export function dispatchToast(message: string) { window.dispatchEvent(new CustomEvent("toast", { detail: message })) }
