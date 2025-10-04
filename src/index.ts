import { Connection, Keypair, LAMPORTS_PER_SOL } from "@solana/web3.js";

// creating the connection to the devnet cluster
const connection = new Connection("https://api.devnet.solana.com");

// generate the keypair
const keyPair = Keypair.generate();

console.log("Public Key:", keyPair.publicKey.toBase58());

// requesting airdrop of 1 SOL
const lamports = 1 * 1e9 || LAMPORTS_PER_SOL; // 1 SOL = 10^9 lamports
const signature = await connection.requestAirdrop(keyPair.publicKey, lamports);

// get the latest blockhash
const { blockhash, lastValidBlockHeight } =
  await connection.getLatestBlockhash();

// confirm the transaction
await connection.confirmTransaction({
  blockhash,
  lastValidBlockHeight,
  signature,
});

// get the balance of the account
const balance = await connection.getBalance(keyPair.publicKey);
console.log("Balance:", balance / LAMPORTS_PER_SOL, "SOL");
