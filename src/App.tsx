/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Server, 
  Smartphone, 
  Hammer, 
  FileText, 
  Monitor, 
  MessageSquare, 
  FolderTree, 
  Power, 
  Activity, 
  Wifi, 
  Shield, 
  Search,
  Plus,
  Trash2,
  Download,
  Upload,
  MapPin,
  Users,
  Terminal as TerminalIcon,
  ChevronRight,
  ChevronLeft,
  Settings,
  Bell,
  Cpu,
  FileImage,
  FileVideo,
  Archive
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type Section = 'servers' | 'terminals' | 'build' | 'capture' | 'mirror' | 'logs' | 'files';

interface Device {
  id: string;
  name: string;
  model: string;
  status: 'online' | 'offline';
  ip: string;
  battery: number;
  lastSeen: string;
}

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [showLogo, setShowLogo] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const lines = [
      'Checking System Integrity...',
      'PlayProtect Status: Bypassed',
      'Kernel: BTmob-PS v2.5.0',
      'Establishing Secure Tunnel...',
      'Root Access: Verified',
      'System Ready.'
    ];

    let currentLine = 0;
    const lineInterval = setInterval(() => {
      if (currentLine < lines.length) {
        setBootLines(prev => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(lineInterval);
        setTimeout(() => setShowLogo(true), 500);
      }
    }, 300);

    return () => clearInterval(lineInterval);
  }, []);

  useEffect(() => {
    if (showLogo) {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
              console.log('Painel Principal Carregado');
              onComplete();
            }, 800);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(progressInterval);
    }
  }, [showLogo, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center font-rajdhani overflow-hidden">
      {!showLogo ? (
        <div className="w-full max-w-md px-8 font-mono text-xs text-neon-green space-y-1">
          {bootLines.map((line, i) => (
            <div key={i} className="boot-text">
              <span className="opacity-50 mr-2">{'>'}</span>
              {line}
            </div>
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-8">
            <h1 className="text-6xl font-audiowide tracking-tighter flex items-center">
              <span className="text-neon-green animate-pulse-neon animate-glitch mr-1">B</span>
              <span className="text-white">Tmob</span>
              <span className="text-neon-red ml-1">-PS</span>
            </h1>
            <div className="absolute -inset-4 bg-neon-green/5 blur-2xl rounded-full -z-10 animate-pulse"></div>
          </div>
          
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-green shadow-[0_0_10px_#39ff14]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-2 text-[10px] font-bold text-neon-green uppercase tracking-[0.3em]">
            Initializing Core Engine {progress}%
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('terminals');
  const [showSplash, setShowSplash] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Galaxy S21', model: 'SM-G991B', status: 'online', ip: '192.168.1.45', battery: 82, lastSeen: 'Just now' },
    { id: '2', name: 'Pixel 6 Pro', model: 'GLUOG', status: 'online', ip: '192.168.1.12', battery: 45, lastSeen: '2m ago' },
    { id: '3', name: 'Redmi Note 10', model: 'M2101K7AG', status: 'offline', ip: '192.168.1.88', battery: 0, lastSeen: '1h ago' },
  ]);

  const logAction = (action: string, data?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] BTMOB_ACTION: ${action}`, data || '');
    // This is where WebView2 would intercept the log
  };

  const menuItems = [
    { id: 'servers', label: 'Servidores', icon: Server },
    { id: 'terminals', label: 'Terminais', icon: Smartphone },
    { id: 'build', label: 'Build & Patch', icon: Hammer },
    { id: 'capture', label: 'Páginas de Captura', icon: FileText },
    { id: 'mirror', label: 'Espelhamento', icon: Monitor },
    { id: 'logs', label: 'Logs de Auditoria', icon: MessageSquare },
    { id: 'files', label: 'FileManager', icon: FolderTree },
  ];

  return (
    <div className="flex h-screen bg-dark-bg text-gray-300 overflow-hidden font-sans">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-dark-card border-r border-dark-border flex flex-col z-20"
      >
        <div className="p-6 flex items-center gap-3 border-b border-dark-border">
          <div className="w-8 h-8 bg-neon-green rounded flex items-center justify-center shadow-[0_0_15px_rgba(57,255,20,0.4)]">
            <Shield className="w-5 h-5 text-black" />
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-xl tracking-tighter text-white">
              BTMOB<span className="text-neon-green">-PS</span>
            </span>
          )}
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto scrollbar-hide">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id as Section);
                logAction('NAVIGATE', { section: item.id });
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeSection === item.id 
                  ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' 
                  : 'hover:bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeSection === item.id ? 'text-neon-green' : 'group-hover:text-neon-green'}`} />
              {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
              {activeSection === item.id && isSidebarOpen && (
                <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-green shadow-[0_0_8px_#39ff14]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-dark-border">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isSidebarOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-dark-border bg-dark-card/50 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-white capitalize">
              {menuItems.find(i => i.id === activeSection)?.label}
            </h2>
            <div className="flex items-center gap-2 px-3 py-1 bg-neon-green/5 border border-neon-green/20 rounded-full">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_5px_#39ff14]" />
              <span className="text-[10px] font-bold text-neon-green uppercase tracking-widest">System Online</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
              <Cpu className="w-4 h-4" />
              <span>CPU: 12%</span>
              <Activity className="w-4 h-4 ml-2" />
              <span>RAM: 2.4GB</span>
            </div>
            <div className="h-8 w-[1px] bg-dark-border" />
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-neon-red rounded-full border-2 border-dark-bg" />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-green to-emerald-600 flex items-center justify-center text-black font-bold text-xs">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {activeSection === 'servers' && <ServersSection logAction={logAction} />}
              {activeSection === 'terminals' && <TerminalsSection devices={devices} logAction={logAction} />}
              {activeSection === 'build' && <BuildSection logAction={logAction} />}
              {activeSection === 'capture' && <CaptureSection logAction={logAction} />}
              {activeSection === 'mirror' && <MirrorSection logAction={logAction} />}
              {activeSection === 'logs' && <LogsSection logAction={logAction} />}
              {activeSection === 'files' && <FilesSection logAction={logAction} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// --- Sections ---

function ServersSection({ logAction }: { logAction: any }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 bg-dark-card border border-dark-border rounded-2xl p-6 neon-glow-green">
          <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
            <Server className="w-5 h-5 text-neon-green" />
            Configuração de Conexão Socket
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Host / IP Address</label>
              <input 
                type="text" 
                placeholder="0.0.0.0" 
                className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 focus:border-neon-green outline-none transition-colors font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Porta</label>
              <input 
                type="text" 
                placeholder="8080" 
                className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 focus:border-neon-green outline-none transition-colors font-mono"
              />
            </div>
          </div>
          <div className="mt-8 flex gap-4">
            <button 
              onClick={() => logAction('SERVER_START')}
              className="flex-1 bg-neon-green text-black font-bold py-3 rounded-xl hover:bg-neon-green/90 transition-all shadow-[0_0_20px_rgba(57,255,20,0.2)]"
            >
              Iniciar Servidor
            </button>
            <button 
              onClick={() => logAction('SERVER_STOP')}
              className="flex-1 border border-neon-red text-neon-red font-bold py-3 rounded-xl hover:bg-neon-red/10 transition-all"
            >
              Parar Servidor
            </button>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-green" />
            Status do Tráfego
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Pacotes Recebidos</span>
              <span className="text-sm font-mono text-neon-green">1,240 pkts</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Pacotes Enviados</span>
              <span className="text-sm font-mono text-neon-green">842 pkts</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Latência Média</span>
              <span className="text-sm font-mono text-neon-green">24ms</span>
            </div>
            <div className="pt-4 border-t border-dark-border">
              <div className="h-24 flex items-end gap-1">
                {[40, 70, 45, 90, 65, 80, 50, 60, 85, 40, 55, 75].map((h, i) => (
                  <div key={i} className="flex-1 bg-neon-green/20 rounded-t-sm relative group">
                    <div style={{ height: `${h}%` }} className="bg-neon-green/60 group-hover:bg-neon-green transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TerminalsSection({ devices, logAction }: { devices: Device[], logAction: any }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Buscar dispositivos..." 
            className="w-full bg-dark-card border border-dark-border rounded-xl pl-12 pr-4 py-2.5 focus:border-neon-green outline-none transition-colors"
          />
        </div>
        <button 
          onClick={() => logAction('DEVICE_REFRESH')}
          className="flex items-center gap-2 px-4 py-2.5 bg-dark-card border border-dark-border rounded-xl hover:border-neon-green transition-all text-sm font-medium"
        >
          <Activity className="w-4 h-4" />
          Atualizar Lista
        </button>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-dark-border">
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Dispositivo</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Modelo</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">IP Address</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Bateria</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border">
            {devices.map((device) => (
              <tr key={device.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${device.status === 'online' ? 'bg-neon-green/10 text-neon-green' : 'bg-gray-800 text-gray-500'}`}>
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{device.name}</div>
                      <div className="text-xs text-gray-500">ID: {device.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-mono text-gray-400">{device.model}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    device.status === 'online' ? 'bg-neon-green/10 text-neon-green' : 'bg-neon-red/10 text-neon-red'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${device.status === 'online' ? 'bg-neon-green animate-pulse' : 'bg-neon-red'}`} />
                    {device.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-mono text-gray-400">{device.ip}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-2 bg-dark-bg rounded-full overflow-hidden border border-dark-border">
                      <div 
                        style={{ width: `${device.battery}%` }} 
                        className={`h-full ${device.battery > 20 ? 'bg-neon-green' : 'bg-neon-red'}`} 
                      />
                    </div>
                    <span className="text-xs font-mono">{device.battery}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => logAction('DEVICE_CONTROL', { id: device.id })}
                      className="p-2 bg-white/5 hover:bg-neon-green/20 hover:text-neon-green rounded-lg transition-all"
                    >
                      <TerminalIcon className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => logAction('DEVICE_DISCONNECT', { id: device.id })}
                      className="p-2 bg-white/5 hover:bg-neon-red/20 hover:text-neon-red rounded-lg transition-all"
                    >
                      <Power className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BuildSection({ logAction }: { logAction: any }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [config, setConfig] = useState({
    host: '',
    port: '',
    apkName: '',
    serverType: 'universal' as 'universal' | 'dedicated',
    permissions: {
      accessibility: false,
      camera: false,
      sms: false,
      microphone: false,
      batteryBypass: false
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setConfig(prev => ({ ...prev, apkName: file.name }));
      logAction('APK_SELECTED', { name: file.name, size: file.size });
    }
  };

  const handleToggle = (id: keyof typeof config.permissions) => {
    setConfig(prev => ({
      ...prev,
      permissions: { ...prev.permissions, [id]: !prev.permissions[id] }
    }));
  };

  const handleCompile = () => {
    const payload = {
      action: 'COMPILE_AND_INJECT_PAYLOAD',
      timestamp: new Date().toISOString(),
      data: {
        host: config.host,
        port: config.port,
        apkName: config.apkName,
        serverType: config.serverType,
        permissions: config.permissions
      }
    };
    
    logAction('COMPILE_AND_INJECT_PAYLOAD', payload);
    
    // WebView2 Integration
    if ((window as any).chrome?.webview?.postMessage) {
      (window as any).chrome.webview.postMessage(JSON.stringify(payload));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-neon-green/10 rounded-xl flex items-center justify-center">
          <Hammer className="w-6 h-6 text-neon-green" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Advanced Build Settings</h3>
          <p className="text-sm text-gray-500">Central de Configuração de Pacotes e Injeção Dinâmica</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Network & Server Settings */}
        <div className="space-y-6">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-6">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-widest">
              <FolderTree className="w-4 h-4 text-neon-green" />
              APK Target
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 px-4 py-3 bg-neon-green/10 border border-neon-green/30 rounded-xl text-xs font-bold text-neon-green uppercase hover:bg-neon-green/20 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Selecionar APK Local
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".apk"
                  onChange={handleFileChange}
                />
              </div>
              {config.apkName && (
                <div className="px-4 py-2 bg-black/40 border border-dark-border rounded-lg flex items-center gap-2">
                  <Archive className="w-4 h-4 text-neon-green" />
                  <span className="text-xs text-gray-400 truncate">{config.apkName}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-6 neon-glow-green">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-widest">
              <Wifi className="w-4 h-4 text-neon-green" />
              Master Connection
            </h4>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Host / IP de Conexão</label>
                <input 
                  type="text" 
                  value={config.host}
                  onChange={(e) => setConfig(prev => ({ ...prev, host: e.target.value }))}
                  placeholder="ex: 192.168.1.100 ou btmob.dns.com" 
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 focus:border-neon-green outline-none transition-colors font-mono text-sm text-neon-green placeholder:text-gray-700"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Porta de Escuta</label>
                <input 
                  type="text" 
                  value={config.port}
                  onChange={(e) => setConfig(prev => ({ ...prev, port: e.target.value }))}
                  placeholder="ex: 8080" 
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 focus:border-neon-green outline-none transition-colors font-mono text-sm text-neon-green placeholder:text-gray-700"
                />
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-6">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-widest">
              <Cpu className="w-4 h-4 text-neon-green" />
              Payload & Stub
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setConfig(prev => ({ ...prev, serverType: 'universal' }))}
                className={`p-4 rounded-xl border transition-all text-left space-y-2 ${
                  config.serverType === 'universal' 
                    ? 'border-neon-green bg-neon-green/10 text-white' 
                    : 'border-dark-border bg-dark-bg text-gray-500 hover:border-white/10'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-widest">Universal</div>
                <div className="text-[10px] leading-tight">Aceita conexões de múltiplos stubs simultaneamente.</div>
              </button>
              <button 
                onClick={() => setConfig(prev => ({ ...prev, serverType: 'dedicated' }))}
                className={`p-4 rounded-xl border transition-all text-left space-y-2 ${
                  config.serverType === 'dedicated' 
                    ? 'border-neon-green bg-neon-green/10 text-white' 
                    : 'border-dark-border bg-dark-bg text-gray-500 hover:border-white/10'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-widest">Dedicado</div>
                <div className="text-[10px] leading-tight">Conexão exclusiva ponto-a-ponto de alta performance.</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Permissions & Injection */}
        <div className="space-y-6">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-6">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-widest">
              <Shield className="w-4 h-4 text-neon-green" />
              Módulos de Injeção
            </h4>
            
            <div className="grid grid-cols-1 gap-3">
              {[
                { id: 'accessibility', label: 'Auto-Acessibilidade', desc: 'Solicitação automática de permissões de leitura de tela.' },
                { id: 'camera', label: 'Bypass de Câmera', desc: 'Ativação silenciosa de sensores frontais e traseiros.' },
                { id: 'sms', label: 'Interceptação SMS', desc: 'Monitoramento e exfiltração de mensagens em tempo real.' },
                { id: 'microphone', label: 'Escuta Ambiental', desc: 'Gravação silenciosa via microfone do dispositivo.' },
                { id: 'batteryBypass', label: 'Ignorar Otimização de Bateria', desc: 'Garante que o serviço não seja encerrado pelo Android.', highlight: true },
              ].map((opt) => (
                <label 
                  key={opt.id} 
                  className={`flex items-center justify-between p-4 bg-dark-bg border rounded-xl cursor-pointer transition-all ${
                    config.permissions[opt.id as keyof typeof config.permissions] 
                      ? 'border-neon-green/50 bg-neon-green/5' 
                      : 'border-dark-border hover:border-white/10'
                  }`}
                >
                  <div className="flex-1 pr-4">
                    <div className={`text-xs font-bold ${opt.highlight ? 'text-neon-green' : 'text-gray-200'}`}>
                      {opt.label}
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5">{opt.desc}</div>
                  </div>
                  <div 
                    className={`w-10 h-5 rounded-full relative transition-colors ${
                      config.permissions[opt.id as keyof typeof config.permissions] ? 'bg-neon-green' : 'bg-gray-800'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleToggle(opt.id as keyof typeof config.permissions);
                    }}
                  >
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                      config.permissions[opt.id as keyof typeof config.permissions] ? 'left-6' : 'left-1'
                    }`} />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button 
            onClick={handleCompile}
            className="w-full bg-neon-green text-black font-black py-6 rounded-2xl shadow-[0_0_40px_rgba(57,255,20,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-[0.2em] text-sm"
          >
            COMPILAR E INJETAR PAYLOAD
          </button>
        </div>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Console de Compilação</h4>
        <div className="bg-black rounded-xl p-4 h-32 font-mono text-[10px] overflow-y-auto scrollbar-hide border border-dark-border text-gray-500">
          <div className="text-neon-green">[READY] Build engine standby. Waiting for payload configuration...</div>
          <div>[INFO] Compiler version: BTMOB-PS-v4.2</div>
        </div>
      </div>
    </div>
  );
}

function CaptureSection({ logAction }: { logAction: any }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Logs Totais', value: '12,402', icon: FileText, color: 'text-neon-green' },
          { label: 'Novos Hoje', value: '+142', icon: Activity, color: 'text-neon-green' },
          { label: 'Alertas', value: '3', icon: Bell, color: 'text-neon-red' },
          { label: 'Sessões Ativas', value: '12', icon: Users, color: 'text-neon-green' },
        ].map((stat, i) => (
          <div key={i} className="bg-dark-card border border-dark-border rounded-2xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-dark-border flex justify-between items-center">
          <h3 className="font-bold text-white">Dados de Formulários Capturados</h3>
          <button 
            onClick={() => logAction('EXPORT_LOGS')}
            className="flex items-center gap-2 text-xs font-bold text-neon-green uppercase tracking-widest hover:underline"
          >
            <Download className="w-4 h-4" /> Exportar CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-dark-border">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Dispositivo</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Página</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Dados</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 text-xs font-mono text-gray-400">2024-05-20 14:22:0{i}</td>
                  <td className="px-6 py-4 text-sm text-white">Galaxy S21</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-gray-400 uppercase">Login_Test_v2</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs font-mono text-neon-green truncate max-w-xs">
                      user: admin_test | pass: ******** | token: 99212
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-gray-500">187.22.102.44</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MirrorSection({ logAction }: { logAction: any }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
      {/* Smartphone Container */}
      <div className="relative w-[320px] h-[650px] bg-black rounded-[40px] border-[8px] border-dark-border shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex-shrink-0">
        {/* Screen Content */}
        <div className="absolute inset-0 bg-[#1a1a1a] flex flex-col">
          {/* Status Bar */}
          <div className="h-6 px-6 flex justify-between items-center text-[10px] text-white/60 font-medium">
            <span>14:30</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3" />
              <div className="w-5 h-2.5 border border-white/40 rounded-sm relative">
                <div className="absolute inset-0.5 bg-neon-green w-3/4" />
              </div>
            </div>
          </div>
          
          {/* Mirror Stream Placeholder */}
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-20 h-20 bg-neon-green/10 rounded-full flex items-center justify-center animate-pulse">
              <Monitor className="w-10 h-10 text-neon-green" />
            </div>
            <div>
              <h4 className="text-white font-bold">Aguardando Stream</h4>
              <p className="text-xs text-gray-500 mt-2">Conecte um dispositivo para iniciar o espelhamento em tempo real</p>
            </div>
            <button 
              onClick={() => logAction('MIRROR_START')}
              className="px-6 py-2 bg-neon-green text-black text-xs font-bold rounded-full"
            >
              Iniciar Conexão
            </button>
          </div>

          {/* Navigation Bar */}
          <div className="h-12 flex justify-around items-center border-t border-white/5">
            <div className="w-3 h-3 border-2 border-white/30 rounded-sm rotate-45" />
            <div className="w-4 h-4 border-2 border-white/30 rounded-full" />
            <div className="w-3 h-3 border-2 border-white/30 rounded-sm" />
          </div>
        </div>
        
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark-border rounded-b-2xl" />
      </div>

      {/* Control Panel */}
      <div className="flex-1 w-full space-y-6">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-white font-bold mb-6 flex items-center gap-2">
            <Settings className="w-5 h-5 text-neon-green" />
            Controle de Eventos
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Coordenadas GPS</h4>
              <div className="grid grid-cols-2 gap-2">
                <input type="text" placeholder="Lat" className="bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-xs outline-none focus:border-neon-green" />
                <input type="text" placeholder="Long" className="bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-xs outline-none focus:border-neon-green" />
              </div>
              <button 
                onClick={() => logAction('SET_LOCATION')}
                className="w-full py-2 bg-white/5 border border-dark-border rounded-lg text-xs font-bold hover:border-neon-green transition-all"
              >
                Injetar Localização
              </button>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ações Rápidas</h4>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => logAction('SCREENSHOT')} className="p-2 bg-white/5 rounded-lg text-[10px] font-bold hover:bg-white/10">SCREENSHOT</button>
                <button onClick={() => logAction('REBOOT')} className="p-2 bg-white/5 rounded-lg text-[10px] font-bold hover:bg-neon-red/20 text-neon-red">REBOOT</button>
                <button onClick={() => logAction('LOCK')} className="p-2 bg-white/5 rounded-lg text-[10px] font-bold hover:bg-white/10">LOCK SCREEN</button>
                <button onClick={() => logAction('WIPE')} className="p-2 bg-white/5 rounded-lg text-[10px] font-bold hover:bg-neon-red/20 text-neon-red">WIPE DATA</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-white font-bold mb-4">Eventos de Toque</h3>
          <div className="h-48 bg-black rounded-xl border border-dark-border p-4 font-mono text-[10px] overflow-y-auto scrollbar-hide">
            <div className="text-gray-500">Aguardando interação...</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogsSection({ logAction }: { logAction: any }) {
  const [activeTab, setActiveTab] = useState<'sms' | 'contacts' | 'gps'>('sms');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-dark-card border border-dark-border rounded-xl w-fit">
        {[
          { id: 'sms', label: 'SMS / Mensagens', icon: MessageSquare },
          { id: 'contacts', label: 'Contatos', icon: Users },
          { id: 'gps', label: 'Histórico GPS', icon: MapPin },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              logAction('LOG_TAB_CHANGE', { tab: tab.id });
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === tab.id ? 'bg-neon-green text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden min-h-[500px]">
        {activeTab === 'sms' && (
          <div className="divide-y divide-dark-border">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-6 hover:bg-white/[0.02] transition-colors flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-white">+55 11 98822-12{i}1</span>
                    <span className="text-[10px] text-gray-500">Hoje, 14:22</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Seu código de verificação é: 99212. Não compartilhe com ninguém.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'contacts' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="p-4 bg-dark-bg border border-dark-border rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neon-green/10 flex items-center justify-center text-neon-green font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Contato Exemplo {i}</div>
                  <div className="text-xs text-gray-500">+55 11 90000-000{i}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'gps' && (
          <div className="p-6 h-[500px] flex items-center justify-center bg-black/20">
            <div className="text-center space-y-4">
              <MapPin className="w-12 h-12 text-neon-green mx-auto animate-bounce" />
              <p className="text-gray-500 font-mono text-xs">MAP_ENGINE_OFFLINE: Aguardando coordenadas do dispositivo...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FilesSection({ logAction }: { logAction: any }) {
  const [currentPath, setCurrentPath] = useState('/storage/emulated/0/');
  const [files, setFiles] = useState([
    { name: 'DCIM', type: 'dir', size: '-', date: '2024-05-10' },
    { name: 'Download', type: 'dir', size: '-', date: '2024-05-12' },
    { name: 'Pictures', type: 'dir', size: '-', date: '2024-05-08' },
    { name: 'WhatsApp', type: 'dir', size: '-', date: '2024-05-09' },
    { name: 'backup_2024.zip', type: 'file', size: '1.2 GB', date: '2024-05-15', ext: 'zip' },
    { name: 'selfie_01.jpg', type: 'file', size: '2.4 MB', date: '2024-05-19', ext: 'jpg' },
    { name: 'tutorial_video.mp4', type: 'file', size: '45 MB', date: '2024-05-18', ext: 'mp4' },
    { name: 'documento_fiscal.pdf', type: 'file', size: '850 KB', date: '2024-05-17', ext: 'pdf' },
    { name: 'config.json', type: 'file', size: '4 KB', date: '2024-05-19', ext: 'json' },
  ]);

  const getFileIcon = (file: any) => {
    if (file.type === 'dir') return <FolderTree className="w-4 h-4 text-neon-green" />;
    const ext = file.ext?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) return <FileImage className="w-4 h-4 text-blue-400" />;
    if (['mp4', 'mkv', 'avi'].includes(ext)) return <FileVideo className="w-4 h-4 text-purple-400" />;
    if (ext === 'pdf') return <FileText className="w-4 h-4 text-red-400" />;
    if (ext === 'zip' || ext === 'rar') return <Archive className="w-4 h-4 text-yellow-400" />;
    return <FileText className="w-4 h-4 text-gray-400" />;
  };

  const handleAction = (action: string, fileName: string) => {
    const fullPath = `${currentPath}${fileName}`;
    const payload = {
      action: `FILE_${action}`,
      path: fullPath,
      timestamp: new Date().toISOString()
    };

    logAction(`FILE_${action}`, payload);

    // WebView2 Integration
    if ((window as any).chrome?.webview?.postMessage) {
      (window as any).chrome.webview.postMessage(JSON.stringify(payload));
    }
  };

  const goBack = () => {
    if (currentPath === '/') return;
    const parts = currentPath.split('/').filter(Boolean);
    parts.pop();
    const newPath = '/' + parts.join('/') + (parts.length > 0 ? '/' : '');
    setCurrentPath(newPath);
    logAction('FILE_NAVIGATE', { path: newPath });
  };

  const navigateTo = (folderName: string) => {
    const newPath = `${currentPath}${folderName}/`;
    setCurrentPath(newPath);
    logAction('FILE_NAVIGATE', { path: newPath });
  };

  return (
    <div className="bg-dark-card border border-neon-green/20 rounded-2xl overflow-hidden flex flex-col h-[700px] neon-glow-green">
      {/* Address Bar */}
      <div className="p-4 bg-white/5 border-b border-dark-border flex items-center gap-4">
        <button 
          onClick={goBack}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-neon-green"
          title="Voltar"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="flex-1 bg-black/40 border border-dark-border rounded-xl px-4 py-2 flex items-center gap-2 text-xs font-mono overflow-hidden">
          <Smartphone className="w-4 h-4 text-neon-green flex-shrink-0" />
          <span className="text-gray-500 flex-shrink-0">Device:</span>
          <span className="text-neon-green truncate">{currentPath}</span>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => handleAction('UPLOAD_GLOBAL', '')} 
            className="flex items-center gap-2 px-3 py-2 bg-neon-green/10 border border-neon-green/30 rounded-xl text-[10px] font-bold text-neon-green uppercase hover:bg-neon-green/20 transition-all"
          >
            <Upload className="w-3.5 h-3.5" /> Upload Global
          </button>
          <button 
            onClick={() => logAction('FILE_REFRESH')} 
            className="p-2 bg-white/5 border border-dark-border rounded-xl hover:border-neon-green transition-all"
          >
            <Activity className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-dark-card z-10 shadow-md">
            <tr className="bg-white/[0.02] border-b border-dark-border">
              <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Nome</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Tamanho</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Data</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border">
            {files.map((file, i) => (
              <tr 
                key={i} 
                className="hover:bg-white/[0.02] transition-colors group cursor-pointer"
                onDoubleClick={() => file.type === 'dir' && navigateTo(file.name)}
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      {getFileIcon(file)}
                    </div>
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{file.name}</span>
                  </div>
                </td>
                <td className="px-6 py-3 text-xs font-mono text-gray-500">{file.size}</td>
                <td className="px-6 py-3 text-xs font-mono text-gray-500">{file.date}</td>
                <td className="px-6 py-3">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {file.type === 'file' && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleAction('DOWNLOAD', file.name); }} 
                        className="p-2 bg-neon-green/10 text-neon-green hover:bg-neon-green hover:text-black rounded-lg transition-all"
                        title="Download para PC"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleAction('UPLOAD_TO_DIR', file.name); }} 
                      className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg transition-all"
                      title="Upload para esta pasta"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleAction('DELETE', file.name); }} 
                      className="p-2 bg-neon-red/10 text-neon-red hover:bg-neon-red hover:text-white rounded-lg transition-all"
                      title="Deletar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {/* Infinite Scroll Simulation Padding */}
            <tr className="h-20"></tr>
          </tbody>
        </table>
      </div>
      
      {/* Footer Info */}
      <div className="px-6 py-3 bg-white/5 border-t border-dark-border flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
        <span>{files.length} Itens encontrados</span>
        <span className="text-neon-green">Acesso root garantido</span>
      </div>
    </div>
  );
}
