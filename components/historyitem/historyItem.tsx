"use client";

import React, { useRef } from "react";
import { saveAs } from "file-saver";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface Props {
  booking: any;
  role?: "owner" | "society";
  onAccept?: () => void;
  onDecline?: () => void;
}

export default function HistoryItem({ booking, role, onAccept, onDecline }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  const downloadPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    // scale image to fit A4 while preserving aspect
    const imgProps = (pdf as any).getImageProperties(imgData);
    const ratio = Math.min(pageWidth / imgProps.width, pageHeight / imgProps.height);
    const imgWidth = imgProps.width * ratio;
    const imgHeight = imgProps.height * ratio;
    pdf.addImage(imgData, "JPEG", (pageWidth - imgWidth) / 2, 20, imgWidth, imgHeight);
    const blob = pdf.output("blob");
    saveAs(blob, `receipt_${booking.id}.pdf`);
  };

  const downloadImage = async (type: "png" | "jpg") => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2 });
    canvas.toBlob((blob) => {
      if (!blob) return;
      const ext = type === "png" ? "png" : "jpg";
      saveAs(blob, `receipt_${booking.id}.${ext}`);
    }, `image/${type}`);
  };

  return (
    <div className="border rounded p-3 bg-white" ref={ref}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{booking.kosName ?? booking.kos?.name}</h3>
          <p className="text-sm text-gray-600">Penyewa: {booking.tenant?.name ?? booking.user?.name}</p>
          <p className="text-sm text-gray-600">Status: <strong>{booking.status}</strong></p>
          <p className="text-sm text-gray-600">Tanggal: {booking.createdAt}</p>
        </div>
        <div className="space-y-2 text-right">
          {role === "owner" && (
            <>
              <button onClick={onAccept} className="px-3 py-1 bg-green-500 text-white rounded">Accept</button>
              <button onClick={onDecline} className="px-3 py-1 bg-red-500 text-white rounded">Decline</button>
            </>
          )}
          <div className="mt-2 space-x-2">
            <button onClick={downloadPDF} className="px-2 py-1 border rounded">Download PDF</button>
            <button onClick={() => downloadImage("png")} className="px-2 py-1 border rounded">PNG</button>
            <button onClick={() => downloadImage("jpg")} className="px-2 py-1 border rounded">JPG</button>
          </div>
        </div>
      </div>

      {/* detail tambahan */}
      <div className="mt-3 text-sm text-gray-700">
        <p>Alamat: {booking.kos?.address ?? booking.address}</p>
        <p>Harga: Rp {(booking.kos?.pricePerMonth ?? booking.pricePerMonth)?.toLocaleString?.("id-ID")}</p>
      </div>
    </div>
  );
}