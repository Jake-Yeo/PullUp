# PullUp API test runner (test-plan.md §5) — requires Docker stack at localhost:4000
$Base = "http://localhost:4000"
$Pass = 0
$Fail = 0
$Skip = 0
$Results = @()

function Test-Case {
    param(
        [string]$Id,
        [string]$Name,
        [scriptblock]$Action
    )
    try {
        & $Action
        $script:Pass++
        $script:Results += [pscustomobject]@{ Id = $Id; Status = 'PASS'; Detail = $Name }
        Write-Host "[PASS] $Id - $Name" -ForegroundColor Green
    } catch {
        $script:Fail++
        $detail = if ($_.Exception.Message) { $_.Exception.Message } else { $_ }
        $script:Results += [pscustomobject]@{ Id = $Id; Status = 'FAIL'; Detail = "$Name :: $detail" }
        Write-Host "[FAIL] $Id - $Name :: $detail" -ForegroundColor Red
    }
}

function Invoke-Api {
    param(
        [string]$Method,
        [string]$Path,
        [object]$Body = $null,
        [int[]]$ExpectStatus = @(200)
    )
    $uri = "$Base$Path"
    $params = @{
        Method = $Method
        Uri = $uri
        ErrorAction = 'Stop'
        TimeoutSec = 30
        UseBasicParsing = $true
    }
    if ($Body -ne $null) {
        $params.ContentType = 'application/json'
        $params.Body = ($Body | ConvertTo-Json -Depth 6 -Compress)
    }
    try {
        $response = Invoke-WebRequest @params
        $status = [int]$response.StatusCode
        $content = $response.Content
    } catch {
        if ($_.Exception.Response) {
            $status = [int]$_.Exception.Response.StatusCode.value__
            $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            $content = $reader.ReadToEnd()
            $reader.Close()
        } else {
            throw
        }
    }
    if ($ExpectStatus -notcontains $status) {
        throw "Expected status $($ExpectStatus -join '|') got $status body=$content"
    }
    if ([string]::IsNullOrWhiteSpace($content)) { return $null }
    return ($content | ConvertFrom-Json)
}

Write-Host "=== PullUp API Manual Tests ===" -ForegroundColor Cyan
Write-Host "Base URL: $Base`n"

# §5.1 User profile
Test-Case '5.1#1' 'GET Alice profile' {
    $u = Invoke-Api GET '/users/000000000000000000000001'
    if ($u.name -notmatch 'Alice') { throw "name=$($u.name)" }
}
Test-Case '5.1#2' 'PATCH Alice profile' {
    Invoke-Api PATCH '/users/000000000000000000000001' @{ name = 'Alice'; age = 26 } | Out-Null
}
Test-Case '5.1#3' 'GET Alice reflects update' {
    $u = Invoke-Api GET '/users/000000000000000000000001'
    if ($u.age -ne 26) { throw "age=$($u.age)" }
}

# §5.2 Social circles
Test-Case '5.2#4' 'GET Alice social circles' {
    $circles = Invoke-Api GET '/users/000000000000000000000001/social_circles'
    if (-not ($circles | Where-Object { $_.name -match 'Run Club' })) { throw 'Run Club missing' }
}
$newCircleId = $null
Test-Case '5.2#5' 'POST new social circle' {
    $r = Invoke-Api POST '/users/000000000000000000000001/social_circles' @{ name = 'New Gaming Group'; circleMembers = @('000000000000000000000003') } @(201)
    $created = $r | Where-Object { $_.name -eq 'New Gaming Group' }
    if (-not $created) { throw 'New Gaming Group not in response' }
    $script:newCircleId = $created._id
}
Test-Case '5.2#6' 'GET Run Club members' {
    $m = Invoke-Api GET '/users/000000000000000000000001/social_circles/000000000000000000000011'
    if (@($m).Count -lt 1) { throw 'no members' }
}
Test-Case '5.2#7' 'PATCH add Bob to Run Club' {
    Invoke-Api PATCH '/users/000000000000000000000001/social_circles/000000000000000000000011' @{ action = 'add'; member_id = '000000000000000000000002' } | Out-Null
}
Test-Case '5.2#8' 'PATCH remove Charlie from Run Club' {
    Invoke-Api PATCH '/users/000000000000000000000001/social_circles/000000000000000000000011' @{ action = 'remove'; member_id = '000000000000000000000003' } | Out-Null
}
Test-Case '5.2#9' 'DELETE Run Club' {
    Invoke-Api DELETE '/users/000000000000000000000001/social_circles/000000000000000000000011' $null @(200) | Out-Null
}

# §5.3 Friends
Test-Case '5.3#10' 'GET Alice friends includes Charlie' {
    $friends = Invoke-Api GET '/users/000000000000000000000001/friends'
    if (-not ($friends | Where-Object { $_.name -eq 'Charlie' -or $_._id -eq '000000000000000000000003' })) { throw 'Charlie missing' }
}
Test-Case '5.3#11' 'POST Charlie friend request to Bob' {
    Invoke-Api POST '/users/000000000000000000000003/friends/000000000000000000000002' $null @(201) | Out-Null
}
Test-Case '5.3#12' 'GET Alice incoming requests' {
    $reqs = Invoke-Api GET '/users/000000000000000000000001/friend_requests?type=incoming'
    if (@($reqs).Count -lt 1) { throw 'no incoming requests' }
}
Test-Case '5.3#13' 'GET Alice outgoing requests' {
    $reqs = Invoke-Api GET '/users/000000000000000000000001/friend_requests?type=outgoing'
    if (@($reqs).Count -lt 1) { throw 'no outgoing requests' }
}
Test-Case '5.3#14' 'Accept Joe friend request' {
    Invoke-Api DELETE '/users/000000000000000000000001/friend_requests/000000000000000000000022?action=accept' $null @(200) | Out-Null
}
Test-Case '5.3#15' 'Rescind Alice request to Bob' {
    Invoke-Api DELETE '/users/000000000000000000000001/friend_requests/000000000000000000000021?action=rescind' $null @(200) | Out-Null
}
Test-Case '5.3#16' 'Remove Charlie from friends' {
    Invoke-Api DELETE '/users/000000000000000000000001/friends/000000000000000000000003' $null @(200) | Out-Null
}

# §5.4 Pullups
$newPullupId = $null
$joeInvitationId = $null
Test-Case '5.4#17' 'POST create pullup' {
    $body = @{
        title = 'Library Study Session'
        description = 'Quiet study at IKB'
        allowPlusOnes = $false
        location = @{ lat = 49.26; lng = -123.25 }
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002', '000000000000000000000003')
        pullupDate = '2026-12-01T18:00:00.000Z'
    }
    $r = Invoke-Api POST '/pullups' $body @(201)
    if (-not $r.id) { throw 'no id' }
    $script:newPullupId = $r.id
}
Test-Case '5.4#18' 'GET created pullup' {
    $p = Invoke-Api GET "/pullups/$newPullupId"
    if ($p.title -ne 'Library Study Session') { throw "title=$($p.title)" }
}
Test-Case '5.4#19' 'PATCH update pullup' {
    $p = Invoke-Api PATCH "/pullups/$newPullupId" @{ title = 'Library Study Session Updated'; allowPlusOnes = $true }
    if ($p.allowPlusOnes -ne $true) { throw 'allowPlusOnes not updated' }
}
Test-Case '5.4#20' 'GET Morning Run invitations' {
    $ids = Invoke-Api GET '/pullups/000000000000000000000031/invitations'
    if ($ids.Count -lt 2) { throw "expected >=2 invitees got $($ids.Count)" }
}
Test-Case '5.4#21' 'POST invite Joe to new pullup' {
    $r = Invoke-Api POST "/pullups/$newPullupId/invitations" @{ invitee_ids = @('000000000000000000000004') } @(201)
    $items = @($r)
    if ($items.Count -lt 1 -or -not $items[0].id) { throw "unexpected response: $($r | ConvertTo-Json -Compress)" }
    $script:joeInvitationId = $items[0].id
}
Test-Case '5.4#22' 'PATCH invitation RSVP true' {
    Invoke-Api PATCH "/pullups/$newPullupId/invitations/$joeInvitationId" @{ rsvp = $true } | Out-Null
}
Test-Case '5.4#23' 'GET pullup RSVPs' {
    $rsvps = Invoke-Api GET "/pullups/$newPullupId/rsvps"
    if ($rsvps -notcontains '000000000000000000000004') { throw "Joe not in RSVPs: $($rsvps -join ',')" }
}
Test-Case '5.4#24' 'PATCH remove Joe invitation' {
    Invoke-Api PATCH "/pullups/$newPullupId/invitations" @{ user_ids = @('000000000000000000000004') } | Out-Null
}
Test-Case '5.4#25' 'DELETE created pullup' {
    Invoke-Api DELETE "/pullups/$newPullupId" $null @(200) | Out-Null
}

# §5.5 User RSVPs
Test-Case '5.5#26' 'GET Bob invitations' {
    $list = Invoke-Api GET '/users/000000000000000000000002/rsvps?type=invitation'
    if (-not ($list | Where-Object { $_.title -eq 'Morning Run' -or $_._id -eq '000000000000000000000031' })) { throw 'Morning Run missing' }
}
Test-Case '5.5#27' 'Bob accepts Morning Run' {
    Invoke-Api PATCH '/users/000000000000000000000002/rsvps/000000000000000000000031' @{ action = 'accept' } | Out-Null
}
Test-Case '5.5#28' 'GET Bob accepted RSVPs' {
    $list = Invoke-Api GET '/users/000000000000000000000002/rsvps?type=rsvp'
    if (-not ($list | Where-Object { $_._id -eq '000000000000000000000031' })) { throw 'Morning Run not in rsvp list' }
}
Test-Case '5.5#29' 'GET Alice upcoming with populated invitees' {
    $list = Invoke-Api GET '/users/000000000000000000000001/rsvps?type=upcoming'
    if ($list.Count -lt 3) { throw "expected >=3 pullups got $($list.Count)" }
    $first = $list[0]
    if ($first.invitees.Count -gt 0) {
        $inv = $first.invitees[0].inviteeId
        if ($inv -is [string]) { throw 'inviteeId not populated' }
        if (-not $inv.name) { throw 'invitee name missing' }
    }
}
Test-Case '5.5#30' 'GET Alice hosted' {
    $list = Invoke-Api GET '/users/000000000000000000000001/rsvps?type=hosted'
    if (-not ($list | Where-Object { $_._id -eq '000000000000000000000031' })) { throw 'Morning Run missing from hosted' }
}
Test-Case '5.5#31' 'GET Bob upcoming' {
    $list = Invoke-Api GET '/users/000000000000000000000002/rsvps?type=upcoming'
    if ($list.Count -lt 2) { throw "expected >=2 got $($list.Count)" }
}
Test-Case '5.5#32' 'Bob rejects Movie Night RSVP' {
    Invoke-Api PATCH '/users/000000000000000000000002/rsvps/000000000000000000000032' @{ action = 'reject' } | Out-Null
}

# §5.6 Validation
Test-Case '5.6#33' 'POST pullup past date -> 400' {
    $body = @{
        title = 'Past Event'
        allowPlusOnes = $false
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002')
        pullupDate = '2020-01-01T18:00:00.000Z'
    }
    Invoke-Api POST '/pullups' $body @(400) | Out-Null
}
Test-Case '5.6#34' 'POST profane title -> 400' {
    $body = @{
        title = 'shit party'
        allowPlusOnes = $false
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002')
        pullupDate = '2026-12-01T18:00:00.000Z'
    }
    Invoke-Api POST '/pullups' $body @(400) | Out-Null
}
Test-Case '5.6#35' 'POST missing invitees -> 400' {
    $body = @{
        title = 'No Invitees'
        allowPlusOnes = $false
        creator = '000000000000000000000001'
        invitees = @()
        pullupDate = '2026-12-01T18:00:00.000Z'
    }
    Invoke-Api POST '/pullups' $body @(400) | Out-Null
}
Test-Case '5.6#36' 'GET invalid user id -> 400' {
    Invoke-Api GET '/users/invalid-id' $null @(400) | Out-Null
}
Test-Case '5.6#37' 'GET missing pullup -> 404' {
    Invoke-Api GET '/pullups/000000000000000000000099' $null @(404) | Out-Null
}

# §5.7 Moderation
Test-Case '5.7#38' 'Profane title moderation' {
    $body = @{
        title = 'fuck this'
        description = 'clean'
        allowPlusOnes = $false
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002')
        pullupDate = '2026-12-01T18:00:00.000Z'
    }
    Invoke-Api POST '/pullups' $body @(400) | Out-Null
}
Test-Case '5.7#39' 'Profane description moderation' {
    $body = @{
        title = 'Clean Title'
        description = 'what the fuck'
        allowPlusOnes = $false
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002')
        pullupDate = '2026-12-01T18:00:00.000Z'
    }
    Invoke-Api POST '/pullups' $body @(400) | Out-Null
}
Test-Case '5.7#40' 'Clean pullup creates 201' {
    $body = @{
        title = 'Clean Hangout'
        description = 'Nice day outside'
        allowPlusOnes = $true
        creator = '000000000000000000000001'
        invitees = @('000000000000000000000002')
        pullupDate = '2026-12-02T18:00:00.000Z'
    }
    $r = Invoke-Api POST '/pullups' $body @(201)
    if ($r.id) { Invoke-Api DELETE "/pullups/$($r.id)" $null @(200) | Out-Null }
}

Write-Host "`n=== Summary ===" -ForegroundColor Cyan
Write-Host "PASS: $Pass  FAIL: $Fail  SKIP: $Skip"
if ($Fail -gt 0) {
    Write-Host "`nFailures:" -ForegroundColor Red
    $Results | Where-Object Status -eq 'FAIL' | ForEach-Object { Write-Host "  $($_.Id): $($_.Detail)" }
    exit 1
}
exit 0
