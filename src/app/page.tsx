'use client';

import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, QrCode } from "lucide-react";

import GerarQRCode from '@/services/qrcode';

export default function QRCodeGeneratorPage() {
  const [link, setLink] = useState('');
  const qrCodeRef = useRef<HTMLDivElement>(null);


  {/* FUNÇÃO SALVAR IMAGEM EM FORMATO .PNG */}
  function handleDownload() {
    if (!link) return alert("O campo não pode estar vazio!");

    const canvas = qrCodeRef.current?.querySelector('canvas');
    if (!canvas) return;

    const image = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = image;
    a.download = "qrcode.png";
    a.click();
  }

  return (
    <div className="min-h-screen w-full bg-[#0d0d0f] text-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-cyan-600/40 via-blue-500/30 to-cyan-400/20 blur-3xl"></div>

      <div className="absolute right-120 top-10 w-[500px] h-[500px] rounded-full bg-cyan-400/1  blur-sm"></div>
      <div className="absolute left-140 bottom-50 w-[400px] h-[400px] rounded-full bg-cyan-400/1 blur-sm"></div>
      <div className="absolute right-170 top-150 w-[300px] h-[300px] rounded-full bg-cyan-400/1  blur-sm"></div>

      <div className="relative z-10 flex flex-col items-center py-24 px-6 max-w-xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
            Gerador de QR Code
          </h1>

          <p className="text-gray-300 mt-3 max-w-md">
            Gere QR Code rápido e grátis!
          </p>
        </div>

        {/* CARD PRINCIPAL */}
        <div className="w-full p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg space-y-6">

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-300">Digite o conteúdo:</label>
            <Input
              placeholder="https://meusite.com"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
            />
          </div>

          {/* QR CODE */}
          <div className="flex justify-center">
            {link ? (
              <div ref={qrCodeRef}>
                <GerarQRCode value={link} size={256} />
              </div>
            ) : (
              <div className="w-[256px] h-[256px] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <QrCode className="w-10 h-10 text-gray-500" />
              </div>
            )}
          </div>

          {/* BOTÃO */}
          <Button
            className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-600/50 text-white flex gap-2"
            onClick={handleDownload}
          >
            <Download className="h-4 w-4" />
            Salvar QR Code
          </Button>
        </div>

        {/* INFORMAÇÕES */}
        <div className="mt-10 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg max-w-lg text-gray-300 text-sm leading-relaxed">
            <p className="font-semibold text-white mb-2">Como salvar:</p>
            <p className="mb-4">Basta clicar no botão “Salvar QR Code”. O arquivo será baixado automaticamente no formato PNG, pronto para ser compartilhado ou impresso.</p>
            <p className="font-semibold text-white mb-2">QR Code pode fazer:</p>
            <p className="">Um QR Code pode armazenar links, textos, contatos, números de telefone, mensagens e muito mais. Ele permite que qualquer pessoa, usando a câmera do celular, acesse rapidamente o conteúdo sem digitar nada — ideal para sites, menus, pagamentos, formulários, Wi-Fi e qualquer informação rápida.</p>
        </div>

      </div>
    </div>
  );
}
