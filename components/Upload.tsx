"use client";
import { getContract } from "@/lib/contract";
import { pinata } from "@/utils/config";
import { useEffect, useState } from "react";

export default function Upload() {
  const [cid, setCid] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const contract = getContract();

  const issueCertificate = async () => {
    const tx = await contract.name();
    console.log(tx, "This is the symbol");
  };
  useEffect(() => {
    issueCertificate();
  }, []);

  const handleUpload = async () => {
    if (!metadata) return;

    const urlRes = await fetch(`/api/url`);
    const urlData = await urlRes.json();

    try {
      const upload = await pinata.upload.public
        .json({
          content: metadata,
          name: metadata.name,
          lang: "json",
        })
        .url(urlData.url);
      console.log(upload, "This is the upload");
      setCid(upload.cid);
    } catch (uploadError) {
      console.error("Upload error:", uploadError);
    }
  };


  async function handleMint(e: any) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/admin/mint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ownerAddress: e.target.owner.value,
        name: e.target.name.value,
        description: e.target.description.value,
        imageCID: e.target.imageCID.value,
        attributes: [
          { trait_type: "Category", value: e.target.category.value },
          { trait_type: "Era", value: e.target.era.value },
        ],
      }),
    });

    const data = await res.json();
    setCid(data.tokenId);
    setLoading(false);
  }

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Issue Antique Certificate</h1>
      <button onClick={handleUpload}>Upload</button>

      <form onSubmit={handleMint} className="space-y-3">
        <input name="owner" placeholder="Owner Wallet Address" required />
        <input name="name" placeholder="Item Name" required />
        <input name="description" placeholder="Description" required />
        <input name="imageCID" placeholder="Image IPFS CID" required />
        <input name="category" placeholder="Category" />
        <input name="era" placeholder="Era" />

        <button
          disabled={loading}
          className="bg-black text-white px-4 py-2"
        >
          {loading ? "Minting..." : "Issue Certificate"}
        </button>
      </form>

      {cid && (
        <p className="mt-4">
          ✅ Certificate Issued. Token ID: <strong>{cid}</strong>
        </p>
      )}
    </main>
  );
}

const metadata = {
  name: "Antique NFT #1001",
  description: "Certified authentic antique",
  image: "ipfs://QmImageCID",
  attributes: [
    { trait_type: "Category", value: "Ceramic" },
    { trait_type: "Era", value: "Qing Dynasty" },
  ],
};
