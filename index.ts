/**
 * Global Internet Safety Authority (GISA)
 * Official JavaScript/TypeScript Integration SDK
 * Version: 1.0.0
 */

export class GisaClient {
    // The strict local loopback boundary
    private static readonly LOCAL_DAEMON_URL = "http://127.0.0.1:44333/verify-age";

    /**
     * Securely pings the local GISA OS-Level Daemon to verify adult status.
     * @returns {Promise<boolean>} True if verified adult, False otherwise.
     */
    static async verifyAdultStatus(): Promise<boolean> {
        try {
            // Attempt to handshake with the local GISA background daemon
            const response = await fetch(this.LOCAL_DAEMON_URL, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                // Fail fast (2 seconds) to prevent hanging third-party apps
                signal: AbortSignal.timeout(2000) 
            });

            if (!response.ok) {
                console.error("[GISA SDK] Local daemon rejected the request.");
                return false;
            }

            const data = await response.json();

            // Strictly evaluate the zero-knowledge boolean flag
            if (data.status && data.is_adult === true) {
                console.log(`[GISA SDK] Authentication Success. GISA-ID: ${data.gisa_id}`);
                return true;
            }
            
            return false;

        } catch (error) {
            console.warn("[GISA SDK] GISA Local Daemon unreachable. Is the GISA client running on this machine?");
            
            // Fallback: If the daemon isn't running, wake up the app via OS-level URI
            this.triggerSystemWakeup();
            return false;
        }
    }

    /**
     * Triggers the operating system to launch the GISA application 
     * if it is currently closed.
     */
    private static triggerSystemWakeup() {
        if (typeof window !== 'undefined') {
            window.location.href = "gisa://authenticate?request=is_adult";
        }
    }
}