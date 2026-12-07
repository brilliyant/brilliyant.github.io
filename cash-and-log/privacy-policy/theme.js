(() => {
    const storageKey = "portfolio-theme"
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)")
    let selectedTheme = null

    try {
        const storedTheme = localStorage.getItem(storageKey)
        if (storedTheme === "light" || storedTheme === "dark") {
            selectedTheme = storedTheme
        }
    } catch (_) {
        // Keep the policy usable when browser storage is blocked.
    }

    function applyTheme() {
        const theme = selectedTheme || (systemPreference.matches ? "dark" : "light")
        document.documentElement.dataset.theme = theme

        const toggle = document.getElementById("theme-toggle")
        if (toggle) {
            toggle.hidden = false
            toggle.setAttribute("aria-pressed", String(theme === "dark"))
        }
    }

    applyTheme()

    document.addEventListener("DOMContentLoaded", () => {
        const toggle = document.getElementById("theme-toggle")
        applyTheme()

        toggle.addEventListener("click", () => {
            selectedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"
            applyTheme()

            try {
                localStorage.setItem(storageKey, selectedTheme)
            } catch (_) {
                // The selection still applies for this page when persistence is unavailable.
            }
        })
    })

    systemPreference.addEventListener("change", () => {
        if (!selectedTheme) applyTheme()
    })

    window.addEventListener("storage", (event) => {
        if (event.key === storageKey || event.key === null) {
            selectedTheme = event.newValue === "dark" || event.newValue === "light"
                ? event.newValue
                : null
            applyTheme()
        }
    })
})()
