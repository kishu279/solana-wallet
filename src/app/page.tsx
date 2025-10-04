import Wallet from "@/components/wallet-adapter";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-3xl">Sourav's Dapp</h1>
        <p>This is a simple dapp to demonstrate how to use Solana wallets.</p>
      </div>
      <div className="">
        <Wallet />
      </div>
    </div>
  );
}
