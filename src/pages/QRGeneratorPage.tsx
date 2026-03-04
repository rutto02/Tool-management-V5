import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  QrCode, Printer, RefreshCw, ArrowLeft, Download, Package, AlertTriangle,
  Pencil, Search, Layers, Box, ChevronDown, ChevronUp, Plus, Save, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Layout } from '@/components/layout/Layout';
import QRCodeLib from 'qrcode';
import { useToolStore } from '@/stores/toolStore';
import { useTransactionStore } from '@/stores/transactionStore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { cn, formatDateShort } from '@/lib/utils';

interface QRLabelData {
  id: string;
  toolCode: string;
  lineNo: string;
  model: string;
  machineNo: string;
  operation: string;
  set: string;
  toolLife: string;
  customer: string;
  qrValue: string;
  qrImageUrl: string;
  pcs: number;
}

// ============================================================
// QR Label Component - Supplement Kanban Template (90mm x 55mm)
// ============================================================
function QRLabel({ data }: { data: QRLabelData }) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (data.qrValue) {
      QRCodeLib.toDataURL(data.qrValue, {
        width: 120, margin: 1,
        color: { dark: '#000000', light: '#ffffff' },
        errorCorrectionLevel: 'M'
      }).then(setQrDataUrl).catch(console.error);
    }
  }, [data.qrValue]);

  const today = new Date().toLocaleDateString('en-GB');

  return (
    <div style={{ display: 'inline-block' }}>
      <div style={{
        width: '340px', height: '220px',
        fontFamily: 'Arial, Helvetica, sans-serif',
        border: '3px solid #000', boxSizing: 'border-box',
        position: 'relative', overflow: 'hidden', background: '#fff',
      }}>
        {/* Row 1 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #000', padding: '4px 8px', height: '28px', boxSizing: 'border-box' }}>
          <span style={{ fontSize: '13px', fontWeight: 'bold', letterSpacing: '1px' }}>SUPPLEMENT KANBAN</span>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>{today}</span>
        </div>
        {/* Row 2 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #000', padding: '2px 8px', height: '24px', boxSizing: 'border-box' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px' }}>ADVICS MANUFACTURING</span>
          <span style={{ fontSize: '11px' }}>1/1</span>
        </div>
        {/* Main content */}
        <div style={{ display: 'flex', height: 'calc(100% - 52px)' }}>
          {/* LEFT */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '2px solid #000' }}>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #000', height: '40px', boxSizing: 'border-box' }}>
              <div style={{ width: '50px', padding: '2px 6px', borderRight: '1px solid #000', height: '100%', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 'bold' }}>TOOL</span>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{data.toolCode}</span>
              </div>
              <div style={{ width: '50px', borderLeft: '1px solid #000', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '9px', color: '#555' }}>Pcs</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{data.pcs || 1}</span>
              </div>
            </div>
            <div style={{ display: 'flex', borderBottom: '1px solid #000', height: '28px', boxSizing: 'border-box' }}>
              <div style={{ width: '50px', borderRight: '1px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>Set</span>
              </div>
              <div style={{ flex: 1, borderRight: '1px solid #000', display: 'flex', alignItems: 'center', padding: '0 4px' }}>
                <span style={{ fontSize: '9px', color: '#555', marginRight: '4px' }}>Line No.</span>
                <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{data.lineNo}</span>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 4px' }}>
                <span style={{ fontSize: '9px', color: '#555', marginRight: '4px' }}>Machine</span>
                <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{data.machineNo}</span>
              </div>
            </div>
            <div style={{ display: 'flex', borderBottom: '2px solid #000', height: '28px', boxSizing: 'border-box' }}>
              <div style={{ width: '50px', borderRight: '1px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{data.set || 'A'}</span>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 8px' }}>
                <span style={{ fontSize: '9px', color: '#555', marginRight: '4px' }}>Operation</span>
                <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{data.operation}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 8px', flex: 1 }}>
              <span style={{ fontSize: '10px', color: '#555', marginRight: '8px' }}>Model</span>
              <span style={{ fontSize: '13px', fontWeight: 'bold' }}>{data.model}</span>
            </div>
          </div>
          {/* RIGHT - QR */}
          <div style={{ width: '110px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '4px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="QR" style={{ width: '90px', height: '90px' }} />
              ) : (
                <div style={{ width: '90px', height: '90px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#999', border: '1px dashed #ccc' }}>No QR</div>
              )}
            </div>
            <div style={{ borderTop: '1px solid #000', width: '100%', textAlign: 'center', padding: '2px 0' }}>
              <span style={{ fontSize: '9px', color: '#555' }}>Tool life</span>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{data.toolLife || '7000'}</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '4px' }}>
        <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#666' }}>{data.qrValue}</span>
      </div>
    </div>
  );
}

// ============================================================
// Main QR Generator Page
// ============================================================
export function QRGeneratorPage() {
  const navigate = useNavigate();
  const { toolLists, generateQRCodes, checkDuplicateKanban, updateToolList, findByKanbanNo } = useToolStore();
  const { assemblies, addAssembly } = useTransactionStore();

  const [labels, setLabels] = useState<QRLabelData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchKanban, setSearchKanban] = useState('');

  // Edit existing QR dialog
  const [editItem, setEditItem] = useState<QRLabelData | null>(null);

  // Assembly dialog
  const [showAssembly, setShowAssembly] = useState(false);
  const [assemblyDesc, setAssemblyDesc] = useState('');
  const [selectedComponents, setSelectedComponents] = useState<Set<string>>(new Set());

  // Build labels from tool lists
  useEffect(() => {
    const items = toolLists.filter(tl => tl.status === 'DRAFT' || tl.status === 'APPROVED');
    const newLabels: QRLabelData[] = items.map((item) => ({
      id: item.id,
      toolCode: item.toolCode,
      lineNo: item.lineNo || 'L000',
      model: item.model || 'N/A',
      machineNo: item.machineNo || 'MC#00',
      operation: 'OP1',
      set: item.set || 'A',
      toolLife: item.toolLife || '7000',
      customer: '9850',
      qrValue: item.kanban || item.qrCodeNew || '',
      qrImageUrl: '',
      pcs: item.qtyToolNew || 1,
    }));
    setLabels(newLabels);
  }, [toolLists]);

  // ── Group by creation date ──
  const groupedByDate = useMemo(() => {
    const groups: Record<string, QRLabelData[]> = {};
    labels.forEach(label => {
      const item = toolLists.find(tl => tl.id === label.id);
      const date = item?.createdAt ? new Date(item.createdAt).toLocaleDateString('th-TH') : 'ไม่ระบุ';
      if (!groups[date]) groups[date] = [];
      groups[date].push(label);
    });
    return groups;
  }, [labels, toolLists]);

  // ── Stats ──
  const totalLabels = labels.length;
  const generatedLabels = labels.filter(l => l.qrValue).length;
  const pendingLabels = totalLabels - generatedLabels;

  // ── Generate All with Duplicate Detection ──
  const handleGenerateAll = async () => {
    setIsGenerating(true);
    let generated = 0;
    let skippedDuplicates = 0;

    for (const item of toolLists) {
      if (item.status !== 'DRAFT' && item.status !== 'APPROVED') continue;

      // Check for duplicates
      const { isDuplicate, existingKanban } = checkDuplicateKanban(item.id);

      if (isDuplicate && existingKanban) {
        skippedDuplicates++;
        continue; // Skip - already has kanban
      }

      if (!item.qrCodeNew && !item.kanban) {
        const result = generateQRCodes(item.id);
        if (result) generated++;
      }
    }

    if (generated > 0) {
      toast.success(`สร้าง QR Code สำเร็จ ${generated} รายการ`);
    }
    if (skippedDuplicates > 0) {
      toast.info(`ข้าม ${skippedDuplicates} รายการที่มี Kanban No. อยู่แล้ว`);
    }
    if (generated === 0 && skippedDuplicates === 0) {
      toast.info('QR Code ทั้งหมดถูกสร้างไว้แล้ว');
    }
    setIsGenerating(false);
  };

  // ── Search by Kanban No. ──
  const handleSearchKanban = () => {
    if (!searchKanban.trim()) return;
    const item = findByKanbanNo(searchKanban.trim());
    if (item) {
      const label = labels.find(l => l.id === item.id);
      if (label) {
        setEditItem(label);
        toast.success(`พบ: ${item.toolCode}`);
      } else {
        toast.info(`พบข้อมูลแต่ไม่อยู่ในรายการ QR`);
      }
    } else {
      toast.error(`ไม่พบ Kanban No.: ${searchKanban}`);
    }
  };

  // ── Save edited QR back ──
  const handleSaveEdit = () => {
    if (!editItem) return;
    updateToolList(editItem.id, {
      toolCode: editItem.toolCode,
      lineNo: editItem.lineNo,
      model: editItem.model,
      machineNo: editItem.machineNo,
      set: editItem.set,
      toolLife: editItem.toolLife,
      kanban: editItem.qrValue,
      qrCodeNew: editItem.qrValue,
    });
    toast.success(`บันทึก ${editItem.toolCode} สำเร็จ`);
    setEditItem(null);
  };

  // ── Create Assembly QR ──
  const handleCreateAssembly = () => {
    if (selectedComponents.size === 0) {
      toast.error('กรุณาเลือก component อย่างน้อย 1 รายการ');
      return;
    }

    const firstComp = toolLists.find(tl => selectedComponents.has(tl.id));
    const assemblyQR = `ASM-${firstComp?.lineNo || 'L000'}-${Date.now().toString(36).toUpperCase()}`;

    addAssembly({
      assemblyQRCode: assemblyQR,
      componentIds: Array.from(selectedComponents),
      lineNo: firstComp?.lineNo || '',
      machineNo: firstComp?.machineNo || '',
      set: firstComp?.set || '',
      description: assemblyDesc || `Assembly ${selectedComponents.size} components`,
    });

    toast.success(`สร้าง Assembly QR: ${assemblyQR} (${selectedComponents.size} components)`);
    setShowAssembly(false);
    setSelectedComponents(new Set());
    setAssemblyDesc('');
  };

  const toggleComponent = (id: string) => {
    const next = new Set(selectedComponents);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedComponents(next);
  };

  // ── Download label as PNG ──
  const handleDownloadLabel = useCallback(async (label: QRLabelData) => {
    try {
      const canvas = document.createElement('canvas');
      const scale = 3;
      canvas.width = 340 * scale;
      canvas.height = 240 * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(scale, scale);
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, 340, 240);
      ctx.fillStyle = '#000';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, 337, 217);
      ctx.font = 'bold 13px Arial';
      ctx.fillText('SUPPLEMENT KANBAN', 10, 20);
      ctx.font = 'bold 12px Arial';
      const today = new Date().toLocaleDateString('en-GB');
      ctx.fillText(today, 260, 20);
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 28); ctx.lineTo(340, 28); ctx.stroke();
      ctx.font = 'bold 12px Arial';
      ctx.fillText('ADVICS MANUFACTURING', 10, 44);
      ctx.font = '11px Arial';
      ctx.fillText('1/1', 310, 44);
      ctx.beginPath(); ctx.moveTo(0, 52); ctx.lineTo(340, 52); ctx.stroke();
      ctx.font = 'bold 18px Arial';
      ctx.fillText(label.toolCode, 80, 82);
      ctx.font = 'bold 11px Arial';
      ctx.fillText('TOOL', 8, 78);
      ctx.font = 'bold 14px Arial';
      ctx.fillText(String(label.pcs || 1), 198, 82);
      ctx.font = '9px Arial';
      ctx.fillText(`Line: ${label.lineNo}  MC: ${label.machineNo}`, 8, 108);
      ctx.font = 'bold 18px Arial';
      ctx.fillText(label.set || 'A', 18, 138);
      ctx.font = '11px Arial';
      ctx.fillText(`Model: ${label.model}`, 8, 165);
      // QR
      if (label.qrValue) {
        const qrUrl = await QRCodeLib.toDataURL(label.qrValue, { width: 180, margin: 1 });
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 240, 58, 90, 90);
          ctx.font = 'bold 16px Arial';
          ctx.fillText(label.toolLife || '7000', 262, 175);
          ctx.font = '9px Arial';
          ctx.fillText('Tool life', 260, 158);
          ctx.font = '10px monospace';
          ctx.fillStyle = '#666';
          ctx.fillText(label.qrValue, 10, 232);
          const link = document.createElement('a');
          link.download = `kanban-${label.toolCode}-${label.set}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
        };
        img.src = qrUrl;
      }
    } catch (e) {
      console.error(e);
      toast.error('ดาวน์โหลดล้มเหลว');
    }
  }, []);

  // ── Print All ──
  const handlePrintAll = useCallback(async () => {
    const withQR = labels.filter(l => l.qrValue);
    if (withQR.length === 0) { toast.error('ไม่มี QR Code สำหรับพิมพ์'); return; }
    toast.info('กำลังเตรียมพิมพ์...');

    const qrUrls: Record<string, string> = {};
    for (const l of withQR) {
      try {
        qrUrls[l.id] = await QRCodeLib.toDataURL(l.qrValue, { width: 200, margin: 1 });
      } catch { /* skip */ }
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) { toast.error('Popup ถูกบล็อก'); return; }
    printWindow.document.write(`<html><head><title>Print Kanban Labels</title>
      <style>@page{size:A4 landscape;margin:5mm;}body{margin:0;font-family:Arial,sans-serif;}
      .grid{display:flex;flex-wrap:wrap;gap:3mm;}.kanban-label{page-break-inside:avoid;}
      .kanban-label *{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}</style>
      </head><body><div class="grid">`);
    for (const l of withQR) {
      printWindow.document.write(`<div class="kanban-label" style="width:90mm;height:55mm;border:2.5px solid #000;box-sizing:border-box;font-family:Arial;position:relative;overflow:hidden;margin:2mm;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #000;padding:0.5mm 2mm;height:6mm;"><span style="font-size:8pt;font-weight:bold;letter-spacing:0.3px;">SUPPLEMENT KANBAN</span><span style="font-size:7pt;font-weight:bold;">${new Date().toLocaleDateString('en-GB')}</span></div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #000;padding:0.3mm 2mm;height:5mm;"><span style="font-size:7pt;font-weight:bold;">ADVICS MANUFACTURING</span><span style="font-size:6pt;">1/1</span></div>
        <div style="display:flex;height:calc(100% - 11mm);">
          <div style="flex:1;display:flex;flex-direction:column;border-right:2px solid #000;overflow:hidden;">
            <div style="display:flex;align-items:center;border-bottom:2px solid #000;height:10mm;"><div style="width:10mm;padding:0 1mm;border-right:1px solid #000;height:100%;display:flex;align-items:center;"><span style="font-size:7pt;font-weight:bold;">TOOL</span></div><div style="flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:0 1mm;"><span style="font-size:11pt;font-weight:bold;overflow:hidden;text-overflow:ellipsis;">${l.toolCode}</span></div><div style="width:10mm;border-left:1px solid #000;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;"><span style="font-size:5pt;">Pcs</span><span style="font-size:8pt;font-weight:bold;">${l.pcs||1}</span></div></div>
            <div style="display:flex;border-bottom:1px solid #000;height:7mm;"><div style="width:10mm;border-right:1px solid #000;display:flex;align-items:center;justify-content:center;"><span style="font-size:6pt;font-weight:bold;">Set</span></div><div style="flex:1;border-right:1px solid #000;display:flex;align-items:center;padding:0 1mm;overflow:hidden;"><span style="font-size:5pt;color:#555;">Line</span><span style="font-size:7pt;font-weight:bold;margin-left:0.5mm;overflow:hidden;text-overflow:ellipsis;">${l.lineNo}</span></div><div style="flex:1;display:flex;align-items:center;padding:0 1mm;overflow:hidden;"><span style="font-size:5pt;color:#555;">MC</span><span style="font-size:7pt;font-weight:bold;margin-left:0.5mm;overflow:hidden;text-overflow:ellipsis;">${l.machineNo}</span></div></div>
            <div style="display:flex;border-bottom:2px solid #000;height:7mm;"><div style="width:10mm;border-right:1px solid #000;display:flex;align-items:center;justify-content:center;"><span style="font-size:11pt;font-weight:bold;">${l.set||'A'}</span></div><div style="flex:1;display:flex;align-items:center;padding:0 1.5mm;overflow:hidden;"><span style="font-size:7pt;font-weight:bold;overflow:hidden;text-overflow:ellipsis;">${l.operation}</span></div></div>
            <div style="display:flex;align-items:center;padding:0.5mm 1.5mm;flex:1;overflow:hidden;"><span style="font-size:5pt;color:#555;margin-right:1mm;">Model</span><span style="font-size:8pt;font-weight:bold;overflow:hidden;text-overflow:ellipsis;">${l.model}</span></div>
          </div>
          <div style="width:24mm;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:0.5mm;">
            <div style="flex:1;display:flex;align-items:center;">${qrUrls[l.id]?`<img src="${qrUrls[l.id]}" style="width:20mm;height:20mm;"/>`:'<div style="width:20mm;height:20mm;background:#eee;"></div>'}</div>
            <div style="border-top:1px solid #000;width:100%;text-align:center;padding:0.3mm 0;"><span style="font-size:5pt;">Tool life</span><div style="font-size:9pt;font-weight:bold;overflow:hidden;text-overflow:ellipsis;">${l.toolLife||'7000'}</div></div>
          </div>
        </div>
      </div>`);
    }
    printWindow.document.write('</div><script>window.onload=function(){window.print();}</script></body></html>');
    printWindow.document.close();
  }, [labels]);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => navigate('/tool-list')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">QR Code Generator</h1>
              <p className="text-slate-500">Supplement Kanban - Component & Assembly QR</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleGenerateAll} disabled={isGenerating || pendingLabels === 0}>
              <RefreshCw className={cn("mr-2 h-4 w-4", isGenerating && "animate-spin")} />
              Generate All ({pendingLabels})
            </Button>
            <Button variant="outline" onClick={handlePrintAll} disabled={generatedLabels === 0}>
              <Printer className="mr-2 h-4 w-4" />Print All ({generatedLabels})
            </Button>
            <Button variant="outline" onClick={() => setShowAssembly(true)} disabled={generatedLabels < 2}>
              <Layers className="mr-2 h-4 w-4" />สร้าง Assembly QR
            </Button>
          </div>
        </div>

        {/* Search Kanban */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="ค้นหา Kanban No. เพื่อแก้ไขข้อมูล QR Code ที่เคย generate ไปแล้ว..."
                  value={searchKanban} onChange={e => setSearchKanban(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleSearchKanban(); }} className="pl-10" />
              </div>
              <Button onClick={handleSearchKanban}>ค้นหา</Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card><CardContent className="p-4"><p className="text-sm text-slate-500">ทั้งหมด</p><p className="text-2xl font-bold">{totalLabels}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-slate-500">Generated</p><p className="text-2xl font-bold text-green-600">{generatedLabels}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-slate-500">Pending</p><p className="text-2xl font-bold text-amber-600">{pendingLabels}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-slate-500">Assembly QR</p><p className="text-2xl font-bold text-purple-600">{assemblies.length}</p></CardContent></Card>
        </div>

        <Tabs defaultValue="component">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="component"><Box className="mr-2 h-4 w-4" />Component QR (เบิก-จ่าย)</TabsTrigger>
            <TabsTrigger value="assembly"><Layers className="mr-2 h-4 w-4" />Assembly QR (ประกอบ Tool)</TabsTrigger>
          </TabsList>

          {/* ── Component QR Tab ── */}
          <TabsContent value="component">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <QrCode className="mr-2 h-5 w-5 text-blue-500" />
                  Component QR - จัดกลุ่มตามวันที่สร้าง
                </CardTitle>
              </CardHeader>
              <CardContent>
                {totalLabels === 0 ? (
                  <div className="text-center py-12">
                    <QrCode className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                    <p className="text-slate-500">ไม่มีรายการ</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[700px]">
                    <div className="space-y-6">
                      {Object.entries(groupedByDate).map(([date, dateLabels]) => (
                        <div key={date}>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="outline" className="text-sm">{date}</Badge>
                            <span className="text-xs text-slate-500">{dateLabels.length} รายการ</span>
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {dateLabels.map(label => {
                              const isDuplicate = !!label.qrValue;
                              return (
                                <Card key={label.id} className={cn("overflow-hidden", isDuplicate && "border-green-200")}>
                                  <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                      <CardTitle className="text-base">{label.toolCode}</CardTitle>
                                      <div className="flex items-center gap-2">
                                        {isDuplicate && <Badge className="text-xs bg-green-100 text-green-700">Generated</Badge>}
                                        {!isDuplicate && <Badge variant="secondary" className="text-xs">Pending</Badge>}
                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditItem({ ...label })}>
                                          <Pencil className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="flex justify-center bg-slate-50 p-3 rounded-lg border">
                                      <QRLabel data={label} />
                                    </div>
                                    <div className="mt-2 flex items-center justify-between">
                                      <div className="text-sm text-slate-500 space-y-0.5">
                                        <p>Line: {label.lineNo} | MC: {label.machineNo} | Set: {label.set}</p>
                                        {label.qrValue && <p className="font-mono text-xs text-blue-600">{label.qrValue}</p>}
                                      </div>
                                      {label.qrValue && (
                                        <Button variant="outline" size="sm" onClick={() => handleDownloadLabel(label)}>
                                          <Download className="mr-1 h-3 w-3" />PNG
                                        </Button>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Assembly QR Tab ── */}
          <TabsContent value="assembly">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Layers className="mr-2 h-5 w-5 text-purple-500" />
                  Assembly QR - เฉพาะ SAC, SAD, SAR, SAT, SAB, SABC, SACH
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const ASSEMBLY_PREFIXES = ['SABC', 'SACH', 'SAC', 'SAD', 'SAR', 'SAT', 'SAB'];
                  const assemblyLabels = labels.filter(l => {
                    return ASSEMBLY_PREFIXES.some(p => l.toolCode.startsWith(p));
                  });
                  if (assemblyLabels.length === 0) {
                    return (
                      <div className="text-center py-12">
                        <Layers className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                        <p className="text-slate-500">ไม่พบ Tool Code ที่ขึ้นต้นด้วย SAC, SAD, SAR, SAT, SAB, SABC, SACH</p>
                      </div>
                    );
                  }
                  // Group by prefix
                  const grouped: Record<string, typeof assemblyLabels> = {};
                  assemblyLabels.forEach(label => {
                    const prefix = ASSEMBLY_PREFIXES.find(p => label.toolCode.startsWith(p)) || 'OTHER';
                    if (!grouped[prefix]) grouped[prefix] = [];
                    grouped[prefix].push(label);
                  });
                  return (
                    <ScrollArea className="h-[700px]">
                      <div className="space-y-6">
                        {Object.entries(grouped).map(([prefix, grpLabels]) => (
                          <div key={prefix}>
                            <div className="flex items-center gap-2 mb-3">
                              <Badge className="bg-purple-100 text-purple-700 text-sm">{prefix}</Badge>
                              <span className="text-xs text-slate-500">{grpLabels.length} รายการ</span>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              {grpLabels.map(label => (
                                <Card key={label.id} className={cn("overflow-hidden", label.qrValue ? "border-purple-200" : "")}>
                                  <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                      <CardTitle className="text-base">{label.toolCode}</CardTitle>
                                      <div className="flex items-center gap-2">
                                        {label.qrValue ? <Badge className="text-xs bg-purple-100 text-purple-700">Generated</Badge> : <Badge variant="secondary" className="text-xs">Pending</Badge>}
                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditItem({ ...label })}><Pencil className="h-3 w-3" /></Button>
                                      </div>
                                    </div>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="flex justify-center bg-slate-50 p-3 rounded-lg border">
                                      <QRLabel data={label} />
                                    </div>
                                    <div className="mt-2 flex items-center justify-between">
                                      <div className="text-sm text-slate-500 space-y-0.5">
                                        <p>Line: {label.lineNo} | MC: {label.machineNo} | Set: {label.set}</p>
                                        {label.qrValue && <p className="font-mono text-xs text-purple-600">{label.qrValue}</p>}
                                      </div>
                                      {label.qrValue && (
                                        <Button variant="outline" size="sm" onClick={() => handleDownloadLabel(label)}>
                                          <Download className="mr-1 h-3 w-3" />PNG
                                        </Button>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  );
                })()}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* ── Edit Existing QR Dialog ── */}
        <Dialog open={!!editItem} onOpenChange={() => setEditItem(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>แก้ไข QR Code ที่เคย Generate ไปแล้ว</DialogTitle></DialogHeader>
            {editItem && (
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-600 font-medium">Kanban No. (QR No.)</p>
                  <p className="font-mono text-lg font-bold text-blue-800">{editItem.qrValue || 'ยังไม่มี'}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-xs">Tool Code</Label><Input value={editItem.toolCode} onChange={e => setEditItem({ ...editItem, toolCode: e.target.value })} /></div>
                  <div><Label className="text-xs">Line No.</Label><Input value={editItem.lineNo} onChange={e => setEditItem({ ...editItem, lineNo: e.target.value })} /></div>
                  <div><Label className="text-xs">Machine No.</Label><Input value={editItem.machineNo} onChange={e => setEditItem({ ...editItem, machineNo: e.target.value })} /></div>
                  <div><Label className="text-xs">Set</Label><Input value={editItem.set} onChange={e => setEditItem({ ...editItem, set: e.target.value })} /></div>
                  <div><Label className="text-xs">Model</Label><Input value={editItem.model} onChange={e => setEditItem({ ...editItem, model: e.target.value })} /></div>
                  <div><Label className="text-xs">Tool Life</Label><Input value={editItem.toolLife} onChange={e => setEditItem({ ...editItem, toolLife: e.target.value })} /></div>
                </div>
                <div className="flex justify-center bg-slate-50 p-3 rounded-lg"><QRLabel data={editItem} /></div>
              </div>
            )}
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setEditItem(null)}>ยกเลิก</Button>
              <Button onClick={handleSaveEdit}><Save className="mr-2 h-4 w-4" />บันทึกทับข้อมูลเดิม</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ── Assembly Creation Dialog ── */}
        <Dialog open={showAssembly} onOpenChange={setShowAssembly}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>สร้าง Assembly QR Code</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-slate-500">
                เลือก Component QR ที่ต้องการรวมเป็น Assembly (เช่น Tool ที่ประกอบกันเป็นชุดเดียว)
              </p>
              <div>
                <Label>คำอธิบาย Assembly</Label>
                <Input value={assemblyDesc} onChange={e => setAssemblyDesc(e.target.value)} placeholder="เช่น ชุด Tool สำหรับ MC-001 Set A" className="mt-1" />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">เลือก Components ({selectedComponents.size} เลือกแล้ว)</p>
                <ScrollArea className="h-[300px] border rounded-lg">
                  <div className="space-y-1 p-2">
                    {labels.filter(l => l.qrValue).map(label => {
                      const selected = selectedComponents.has(label.id);
                      return (
                        <div key={label.id}
                          className={cn("flex items-center justify-between p-2 rounded cursor-pointer transition-colors",
                            selected ? "bg-purple-50 border border-purple-200" : "hover:bg-slate-50")}
                          onClick={() => toggleComponent(label.id)}>
                          <div className="flex items-center gap-3">
                            <div className={cn("w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                              selected ? "bg-purple-600 border-purple-600" : "border-slate-300")}>
                              {selected && <span className="text-white text-xs">✓</span>}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{label.toolCode}</p>
                              <p className="text-xs text-slate-500">Line: {label.lineNo} | Set: {label.set}</p>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-blue-600">{label.qrValue}</span>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setShowAssembly(false)}>ยกเลิก</Button>
              <Button onClick={handleCreateAssembly} disabled={selectedComponents.size === 0} className="bg-purple-600 hover:bg-purple-700">
                <Layers className="mr-2 h-4 w-4" />สร้าง Assembly ({selectedComponents.size})
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
