// Import the core class we just created in index.ts
import { GisaClient } from './index';

async function executeSecurityAudit() {
    console.log("--------------------------------------------------");
    console.log("[AUDIT] Initiating Zero-Knowledge Local Handshake...");
    console.log("--------------------------------------------------");

    // Execute the identical command a third-party vendor would use
    const isAuthorized = await GisaClient.verifyAdultStatus();

    console.log("\n--------------------------------------------------");
    if (isAuthorized) {
        console.log("[RESULT] ACCESS GRANTED: The local daemon securely verified the adult status.");
    } else {
        console.log("[RESULT] ACCESS DENIED: Verification failed, user is a minor, or daemon is offline.");
    }
    console.log("--------------------------------------------------");
}

executeSecurityAudit();