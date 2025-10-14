import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

// sending 0.1 sol to the given public key address
async function sendSol(
  publickey: string,
  connection: Connection,
  senderPublicKey: PublicKey,
  sendTransaction: (
    transaction: Transaction,
    connection: Connection
  ) => Promise<string>
) {
  try {
    // recipient public key
    const recipientPublicKey = new PublicKey(publickey);
    console.log("Recipient:", recipientPublicKey.toBase58());
    console.log("Sender:", senderPublicKey.toBase58());

    // Create transaction
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: senderPublicKey,
        toPubkey: recipientPublicKey,
        lamports: 0.1 * LAMPORTS_PER_SOL, // 0.1 SOL
      })
    );

    // Send transaction
    const signature = await sendTransaction(transaction, connection);
    console.log("Transaction signature:", signature);

    return signature;
  } catch (error) {
    console.error("Error sending SOL:", error);
    throw error;
  }
}

export { sendSol };
