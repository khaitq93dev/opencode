import { TextAttributes } from "@opentui/core"
import { useTheme } from "../context/theme"
import { useDialog } from "@tui/ui/dialog"
import { processStartTime } from "@/util/opencode-process"

export function DialogUptime() {
  const { theme } = useTheme()
  const dialog = useDialog()

  const now = Date.now()
  const elapsed = now - processStartTime()
  const seconds = Math.floor(elapsed / 1000)
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  const parts = [
    ...(days > 0 ? [`${days}d`] : []),
    ...(hours > 0 ? [`${hours}h`] : []),
    ...(minutes > 0 ? [`${minutes}m`] : []),
    `${secs}s`,
  ]
  const time = new Date(now).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })

  return (
    <box paddingLeft={2} paddingRight={2} gap={1} paddingBottom={1}>
      <box flexDirection="row" justifyContent="space-between">
        <text fg={theme.text} attributes={TextAttributes.BOLD}>
          Uptime
        </text>
        <text fg={theme.textMuted} onMouseUp={() => dialog.clear()}>
          esc
        </text>
      </box>
      <text fg={theme.text}>
        {time} &nbsp;up {parts.join(" ")}
      </text>
    </box>
  )
}
