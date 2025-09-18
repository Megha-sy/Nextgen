
"use client";

import QRCode from "qrcode.react";

interface QrCodeDisplayProps {
  url: string;
}

export function QrCodeDisplay({ url }: QrCodeDisplayProps) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <QRCode
        value={url}
        size={256}
        level={"H"}
        includeMargin={true}
      />
    </div>
  );
}
