'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, Copy, X, ImageIcon, File as FileIcon } from 'lucide-react';
import { OCRResponse } from '@/types/ocr';

interface OCRUploadProps {
  onSuccess?: (result: OCRResponse) => void;
}

export default function OCRUpload({ onSuccess }: OCRUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OCRResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setFile(null);
    setStatus('idle');
    setError(null);
    setResult(null);
  };

  const handleFile = (selectedFile: File) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Formato inválido. Use PDF, JPG ou PNG.');
      setStatus('error');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('Arquivo muito grande. Limite de 10MB.');
      setStatus('error');
      return;
    }

    setFile(selectedFile);
    setError(null);
    setStatus('idle');
    setResult(null);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const uploadFile = async () => {
    if (!file) return;

    setStatus('uploading');
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/ocr', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Falha no processamento');

      setResult(data);
      setStatus('success');
      if (onSuccess) onSuccess(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar documento');
      setStatus('error');
    }
  };

  const copyToClipboard = () => {
    if (result?.text) {
      navigator.clipboard.writeText(result.text);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

        <div className="relative bg-[#111113] border border-zinc-800 rounded-[2rem] p-8 transition-all duration-300">
          
          {status === 'idle' && (
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                cursor-pointer flex flex-col items-center justify-center py-12 px-4
                border-2 border-dashed rounded-[1.5rem] transition-all duration-300
                ${isDragging ? 'border-green-500 bg-green-500/5 scale-[1.01]' : 'border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50'}
              `}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*,application/pdf"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
              
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                <Upload className="text-zinc-400 group-hover:text-green-400 transition-colors" size={32} />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">Upload de Comprovante</h3>
              <p className="text-zinc-500 text-center max-w-xs mx-auto">
                Arraste um arquivo ou clique para navegar. Aceitamos PDF, JPG e PNG.
              </p>
            </div>
          )}

          {file && status !== 'uploading' && (
            <div className="space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="flex items-center justify-between bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400">
                    {file.type.includes('pdf') ? <FileText size={24} /> : <ImageIcon size={24} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white truncate max-w-[200px] sm:max-w-[300px]">
                      {file.name}
                    </p>
                    <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button 
                  onClick={reset}
                  className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <button
                onClick={uploadFile}
                className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-all shadow-lg shadow-white/5 active:scale-[0.98]"
              >
                Iniciar Leitura IA
              </button>
            </div>
          )}

          {status === 'uploading' && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-12 h-12 text-green-500 animate-spin" />
              <div className="text-center">
                <p className="text-lg font-medium text-white">Analisando documento...</p>
                <p className="text-sm text-zinc-500">Nossa IA está extraindo os dados para você.</p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="py-6 flex flex-col items-center space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                <AlertCircle size={32} />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-white">Ops! Algo deu errado</p>
                <p className="text-sm text-zinc-500">{error}</p>
              </div>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 transition-all"
              >
                Tentar novamente
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Result Section */}
      {status === 'success' && result && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-8 duration-500 space-y-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 size={20} />
              <span className="text-sm font-medium">Leitura concluída com sucesso</span>
            </div>
            <button 
              onClick={copyToClipboard}
              className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800"
            >
              <Copy size={14} />
              Copiar texto
            </button>
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-emerald-500/10 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-[#111113] border border-zinc-800 rounded-[2rem] p-6">
              <pre className="text-sm text-zinc-300 font-mono whitespace-pre-wrap max-h-[400px] overflow-y-auto custom-scrollbar leading-relaxed">
                {result.text}
              </pre>
            </div>
          </div>
          
          <button 
            onClick={reset}
            className="w-full py-3 text-sm text-zinc-500 hover:text-white transition-colors"
          >
            Processar outro arquivo
          </button>
        </div>
      )}
    </div>
  );
}
