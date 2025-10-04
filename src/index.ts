import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  sendAndConfirmTransaction,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";

(async () => {
  try {
    const connection = new Connection("http://127.0.0.1:8899", "confirmed");
    console.log("connection success");

    // creating the keypair
    const payer = Keypair.generate();
    const receiverPublicKey = Keypair.generate().publicKey;

    console.log("Requesting airdrop...");
    // generating airdrop
    const balance = 2 * 1e9 || LAMPORTS_PER_SOL;
    const signature = await connection.requestAirdrop(payer.publicKey, balance);
    console.log("Airdrop confirmed.");

    // confirming the airdrop
    const getLatestBlockhash = await connection.getLatestBlockhash();

    // confirming the transaction
    await connection.confirmTransaction(
      { signature, ...getLatestBlockhash },
      "confirmed"
    );

    // creating the transfer instruction
    const transferInstruction = SystemProgram.transfer({
      fromPubkey: payer.publicKey,
      toPubkey: receiverPublicKey,
      lamports: balance / 2,
    });

    // creating the transaction
    const transaction = new Transaction().add(transferInstruction); // many instructions can be added to the transaction

    // sending and confirming the transaction
    const transactionSignature = await sendAndConfirmTransaction(
      connection,
      transaction,
      [payer]
    );

    console.log("Transfer Transaction Signature:", transactionSignature);

    // get the balance of the reciever
    const receiverBalance = await connection.getBalance(receiverPublicKey);
    const payerBalance = await connection.getBalance(payer.publicKey);
    console.log("Payer Balance:", `${payerBalance}`);
    console.log("Receiver Balance:", `${receiverBalance}`);
  } catch (err) {
    console.error(err);
  }
})();
