"use client";

import { sendSol } from "@/lib/client";
import Wallet from "@/components/wallet-adapter";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

function TransferForm() {
  const [publickey, setPublickey] = useState<string>("");
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  async function handler() {
    if (!publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    if (!publickey) {
      alert("Please enter a recipient address!");
      return;
    }

    try {
      alert("sending 0.1 sol");
      await sendSol(publickey, connection, publicKey, sendTransaction);
      alert("success");
    } catch (error) {
      console.error(error);
      alert("error");
    }
  }

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col space-y-4">
        <p>Enter the publickey of the recipient</p>

        <input
          type="text"
          value={publickey}
          onChange={(e) => {
            setPublickey(e.target.value);
          }}
          className="outline px-2 py-1 "
          placeholder="Enter Solana address"
        />

        <button
          onClick={() => {
            handler();
          }}
          className="px-4 py-2 outline rounded-xl hover:bg-neutral-200"
        >
          send 0.1 sol
        </button>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Wallet>
      <TransferForm />
    </Wallet>
  );
}
