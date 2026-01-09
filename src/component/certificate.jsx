import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import { db } from "../firesetup/firebase";
import { doc, getDoc } from "firebase/firestore";

const CertificateDownload = ({ currentUser }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!currentUser) return;
    const fetchUser = async () => {
      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) setUser(snap.data());
    };
    fetchUser();
  }, [currentUser]);

  const generateCertificate = () => {
    if (!user) return;

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setFillColor(255, 250, 240);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    doc.setLineWidth(4);
    doc.setDrawColor(212, 175, 55);
    doc.rect(20, 20, pageWidth - 40, pageHeight - 40);

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(50);
    doc.setTextColor(50, 50, 50);
    doc.text("Certificate of Completion", pageWidth / 2, 150, {
      align: "center",
    });

    // Decorative line
    doc.setLineWidth(2);
    doc.setDrawColor(212, 175, 55);
    doc.line(pageWidth / 2 - 120, 160, pageWidth / 2 + 120, 160);

    // Recipient Name
    doc.setFontSize(40);
    doc.setTextColor(0, 0, 128);
    doc.setFont("times", "bolditalic");
    doc.text(user.name, pageWidth / 2, 250, { align: "center" });

    // Program Info
    doc.setFont("helvetica", "normal");
    doc.setFontSize(22);
    doc.setTextColor(50, 50, 50);
    doc.text(
      "has successfully completed the Mentorship Program",
      pageWidth / 2,
      300,
      { align: "center" }
    );

    // Date
    const date = new Date().toLocaleDateString();
    doc.setFontSize(16);
    doc.text(`Date: ${date}`, pageWidth / 2, 350, { align: "center" });

    // Signatures
    doc.setLineWidth(1);
    doc.line(150, 450, 300, 450);
    doc.line(pageWidth - 300, 450, pageWidth - 150, 450);
    doc.setFontSize(14);
    doc.text("Mentor", 225, 470, { align: "center" });
    doc.text("Director", pageWidth - 225, 470, { align: "center" });

    // // Optional seal (circle)
    // doc.setDrawColor(212, 175, 55);
    // doc.setLineWidth(3);
    // doc.circle(pageWidth - 100, 100, 50, "S"); // S for stroke only
    // doc.setFontSize(12);
    // doc.text("Seal", pageWidth - 100, 105, { align: "center" });

    // Save PDF
    doc.save(`${user.name}-certificate.pdf`);
  };

  if (!user)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading user info...
        </p>
      </div>
    );

  if (!user.certified)
    return (
      <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg border border-gray-300 text-center">
        <p className="text-red-600 font-semibold">
          Your certificate will be available once you are certified.
        </p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto mt-10 p-10 bg-white border-4 border-yellow-500 shadow-xl rounded-lg relative">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-6">
        Certificate of Completion
      </h1>

      <div className="border-t-4 border-yellow-500 w-32 mx-auto mb-6"></div>

      <p className="text-center text-3xl font-semibold text-gray-900 mb-4">
        {user.name}
      </p>

      <p className="text-center text-lg text-gray-700 mb-8">
        has successfully completed the{" "}
        <span className="font-bold">Mentorship Program</span>
      </p>

      <p className="text-center text-gray-600 mb-8">
        Date: {new Date().toLocaleDateString()}
      </p>

      <div className="flex justify-between mt-12 px-16">
        <div className="text-center">
          <div className="border-t border-gray-700  mx-auto"></div>
          <p className="mt-2 text-gray-700 font-semibold">Mentor</p>
        </div>
        <div className="text-center">
          <div className="border-t border-gray-700  mx-auto"></div>
          <p className="mt-2 text-gray-700 font-semibold">Director</p>
        </div>
      </div>

      <div className="text-center mt-10">
        <button
          onClick={generateCertificate}
          className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition-colors duration-200"
        >
          Download Certificate
        </button>
      </div>
    </div>
  );
};

export default CertificateDownload;
