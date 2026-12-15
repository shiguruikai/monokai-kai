<#
.SYNOPSIS
  Prints timestamped messages for the Monokai Kai sample.
.PARAMETER Command
  The command to run: start or stop.
.LINK
  https://example.com
#>
param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Command,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$Names = @()
)

# Line comment: https://example.com
Set-Variable -Name MAX_COUNT -Value 255 -Option Constant
$logFile = Join-Path $env:TEMP "example.log"

# Prints a timestamped message and appends it to the log file.
function Write-Message {
  param([string]$Message = "Monokai Kai")
  $line = "[$(Get-Date -Format HH:mm:ss)] $Message"
  Write-Output $line
  $line >> $logFile
}

switch ($Command) {
  "start" {
    foreach ($name in $Names) {
      Write-Message "Hello, ${name} (max: $MAX_COUNT)"
    }
  }
  "stop" {
    Write-Message
    $file = Get-Item $logFile
    Write-Output "$($file.Name): $($file.Length)"
    Get-Content $logFile | Sort-Object | Group-Object -NoElement
  }
  default {
    Write-Error "Unknown command: $Command"
    exit 2
  }
}
Write-Output "Exit code: $(if ($?) { 0 } else { 1 })"
