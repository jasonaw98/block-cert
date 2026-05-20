import { notFound } from "next/navigation";

async function getCertificate(tokenId: string) {
  const res = await fetch(
    `/api/verify/${tokenId}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function VerifyPage({
  params,
}: {
    params: Promise<{ tokenId: string }>
}) {
  const { tokenId } = await params;
  const cert = await getCertificate(tokenId);
  if (!cert) notFound();

  const issuedDate = new Date(cert.issuedAt * 1000).toLocaleDateString();

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Antique Authenticity Verification
      </h1>

      <div className="border rounded-lg p-4 space-y-2">
        <p>
          <strong>Status:</strong>{" "}
          {cert.valid ? "✅ Valid Certificate" : "❌ Revoked"}
        </p>
        <p>
          <strong>Token ID:</strong> {tokenId}
        </p>
        <p>
          <strong>Issued On:</strong> {issuedDate}
        </p>
        <p>
          <strong>Owner:</strong>{" "}
          <span className="break-all">{cert.owner}</span>
        </p>

        <a
          href={cert.tokenURI.replace("ipfs://", "https://ipfs.io/ipfs/")}
          target="_blank"
          className="text-blue-600 underline"
        >
          View Certificate Details
        </a>
      </div>
    </main>
  );
}
