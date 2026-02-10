import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export default function gerarCertificadoPDF(nome, curso) {
  return new Promise((resolve, reject) => {
    try {
      const pastaCertificados = path.join("src", "uploads", "certificados");
      if (!fs.existsSync(pastaCertificados)) {
        fs.mkdirSync(pastaCertificados, { recursive: true });
      }

      const nomeArquivo = `certificado_${Date.now()}.pdf`;
      const caminhoCompleto = path.join(pastaCertificados, nomeArquivo);

      const doc = new PDFDocument({
        size: "A4",
        layout: "landscape"
      });

      const stream = fs.createWriteStream(caminhoCompleto);
      doc.pipe(stream);

      // === 🔥 Carregar fontes Montserrat ===
      const fontRegular = path.join("src", "fonts", "Montserrat-Regular.ttf");
      const fontBold = path.join("src", "fonts", "Montserrat-Bold.ttf");

      doc.registerFont("Montserrat", fontRegular);
      doc.registerFont("Montserrat-Bold", fontBold);

      // === FUNDO PRETO ===
      doc.rect(0, 0, doc.page.width, doc.page.height).fill("#0b0b0d");

      // === FAIXA ROXA DIAGONAL ===
      doc.fill("#6225E6");
      doc.polygon(
        [0, 0],
        [300, 0],
        [0, 300]
      ).fill();

      // === LOGO DA DISCIPULUS ===
      const logoPath = path.join("src", "uploads", "logo.png");
      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, doc.page.width - 230, 40, {
          width: 180
        });
      }

      // === TÍTULO ===
      doc.fill("#FFFFFF")
        .font("Montserrat-Bold")
        .fontSize(40)
        .text("CERTIFICADO DE CONCLUSÃO", 70, 70, {
          align: "center"
        });

      // Linha roxa decorativa
      doc.moveTo(200, 140)
        .lineTo(doc.page.width - 200, 140)
        .strokeColor("#8e3de0")
        .lineWidth(3)
        .stroke();

      // === TEXTO PRINCIPAL ===
      doc.fill("#DDDDDD")
        .font("Montserrat")
        .fontSize(22)
        .text("Este certificado é concedido a:", 70, 200, {
          align: "center"
        });

      // Nome destacado
      doc.fill("#FFFFFF")
        .font("Montserrat-Bold")
        .fontSize(40)
        .text(nome, 70, 250, {
          align: "center"
        });

      // "Conclusão do curso"
      doc.fill("#DDDDDD")
        .font("Montserrat")
        .fontSize(22)
        .text("pela conclusão do curso:", 70, 320, {
          align: "center"
        });

      // Nome do curso roxo destaque
      doc.fill("#C89CFF")
        .font("Montserrat-Bold")
        .fontSize(32)
        .text(curso, 70, 370, {
          align: "center"
        });

      // Assinatura
      doc.fill("#FFFFFF")
        .font("Montserrat")
        .fontSize(16)
        .text("____________________________________", 80, 500);

      doc.text("Equipe Discipulus", 80, 450);

      // Finaliza
      doc.end();

      stream.on("finish", () => {
        resolve(`uploads/certificados/${nomeArquivo}`);
      });

    } catch (err) {
      reject(err);
    }
  });
}