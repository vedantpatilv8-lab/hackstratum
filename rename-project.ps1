# rename-project.ps1
#
# Safely renames "HackStratum" -> "HackStratum" across a project.

$ErrorActionPreference = "Stop"

# Case-SENSITIVE dictionary (StringComparer.Ordinal) — fixes duplicate key issue
$OldTerms = New-Object 'System.Collections.Generic.Dictionary[string,string]' ([System.StringComparer]::Ordinal)
$OldTerms.Add("HACKSTRATUM", "HACKSTRATUM")
$OldTerms.Add("HackStratum", "HackStratum")
$OldTerms.Add("Hackstratum", "Hackstratum")
$OldTerms.Add("hackstratum", "hackstratum")

$ProjectDir = Get-Location
$ProjectName = Split-Path $ProjectDir -Leaf
$Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$BackupDir = Join-Path (Split-Path $ProjectDir -Parent) "$ProjectName-backup-$Timestamp"

$ExcludeDirs = @(".git", "node_modules", "dist", "build", ".next", "venv", ".venv", "__pycache__", ".cache")
$BinaryExtensions = @(".png",".jpg",".jpeg",".gif",".ico",".svg",".woff",".woff2",".ttf",".eot",".mp4",".mov",".zip",".pdf",".exe",".dll")

Write-Host "=================================================="
Write-Host " HackStratum Rename Tool (PowerShell)"
Write-Host "=================================================="
Write-Host "Project folder: $ProjectDir"
Write-Host "Backup will be created at: $BackupDir"
Write-Host ""
$confirm = Read-Host "Proceed? This will modify files in place after backing up. (y/n)"
if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "Aborted. No changes made."
    exit 0
}

Write-Host ""
Write-Host "[1/4] Creating backup..."
Copy-Item -Path $ProjectDir -Destination $BackupDir -Recurse -Force
Write-Host "      Backup created at $BackupDir"

function Test-ExcludedPath($path) {
    foreach ($ex in $ExcludeDirs) {
        if ($path -match [regex]::Escape("\$ex\") -or $path -match [regex]::Escape("\$ex$")) {
            return $true
        }
    }
    return $false
}

Write-Host ""
Write-Host "[2/4] Replacing text occurrences in files..."

$changedFiles = 0

$allFiles = Get-ChildItem -Path $ProjectDir -Recurse -File | Where-Object {
    -not (Test-ExcludedPath $_.FullName) -and ($BinaryExtensions -notcontains $_.Extension.ToLower())
}

foreach ($file in $allFiles) {
    try {
        $content = Get-Content -Path $file.FullName -Raw -ErrorAction Stop
    } catch {
        continue
    }

    if ($null -eq $content) { continue }
    if ($content -notmatch "(?i)hackstratum") { continue }

    $original = $content
    foreach ($old in $OldTerms.Keys) {
        $content = $content -creplace [regex]::Escape($old), $OldTerms[$old]
    }

    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "      Updated: $($file.FullName)"
        $changedFiles++
    }
}

Write-Host "      Total files with text updated: $changedFiles"

Write-Host ""
Write-Host "[3/4] Renaming files and folders..."

$renamedCount = 0

$allItems = Get-ChildItem -Path $ProjectDir -Recurse | Where-Object {
    -not (Test-ExcludedPath $_.FullName)
} | Sort-Object { $_.FullName.Length } -Descending

foreach ($item in $allItems) {
    $name = $item.Name
    if ($name -match "(?i)hackstratum") {
        $newName = $name
        foreach ($old in $OldTerms.Keys) {
            $newName = $newName -creplace [regex]::Escape($old), $OldTerms[$old]
        }
        if ($newName -ne $name) {
            $newPath = Join-Path $item.DirectoryName $newName
            Rename-Item -Path $item.FullName -NewName $newName -Force
            Write-Host "      Renamed: $($item.FullName) -> $newPath"
            $renamedCount++
        }
    }
}

Write-Host "      Total files/folders renamed: $renamedCount"

Write-Host ""
Write-Host "[4/4] Done."
Write-Host "=================================================="
Write-Host " Summary"
Write-Host "=================================================="
Write-Host " Files with text replaced: $changedFiles"
Write-Host " Files/folders renamed:    $renamedCount"
Write-Host " Backup saved at:          $BackupDir"
Write-Host "=================================================="