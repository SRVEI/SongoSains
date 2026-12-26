$raw = "protocol=https`nhost=github.com`n" | git credential fill
$token = ($raw | Select-String '^password=(.*)').Matches.Groups[1].Value
$headers = @{ Authorization = "token $token"; Accept = "application/vnd.github+json"; "User-Agent" = "git" }

# Picu workflow deploy
try {
  Invoke-RestMethod -Uri "https://api.github.com/repos/kymoura09/SongoSains/actions/workflows/deploy-frontend.yml/dispatches" `
    -Method Post -Headers $headers -Body (@{ ref = "main" } | ConvertTo-Json) | Out-Null
  Write-Output "WORKFLOW_DISPATCHED"
}
catch { Write-Output "DISPATCH_ERROR: $($_.ErrorDetails.Message)" }

Start-Sleep -Seconds 5
# Pantau status run terbaru
$deadline = (Get-Date).AddMinutes(8)
do {
  Start-Sleep -Seconds 15
  $runs = Invoke-RestMethod -Uri "https://api.github.com/repos/kymoura09/SongoSains/actions/workflows/deploy-frontend.yml/runs?per_page=1" -Headers $headers
  $r = $runs.workflow_runs[0]
  if ($r) { Write-Output ("RUN: {0} status={1} conclusion={2}" -f $r.id, $r.status, $r.conclusion) }
} while ($r -and $r.status -ne "completed" -and (Get-Date) -lt $deadline)
if ($r.conclusion) { Write-Output "FINAL: $($r.conclusion)" }
