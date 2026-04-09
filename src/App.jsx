import React, { useState, useEffect } from 'react';
import { FiPlus, FiBox, FiCheckCircle, FiClock, FiActivity } from 'react-icons/fi';
import { getOSList, createOS, updateOS, deleteOS } from './services/osService';
import OSForm from './components/OSForm';
import OSList from './components/OSList';
import './index.css';

function App() {
  const [ordens, setOrdens] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingOS, setEditingOS] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchOS = async () => {
    try {
      setLoading(true);
      const data = await getOSList();
      setOrdens(data);
    } catch (error) {
      console.error("Erro ao puxar dados", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOS();
  }, []);

  const handleSaveOS = async (data) => {
    setIsSaving(true);
    try {
      const dbPromise = editingOS ? updateOS(editingOS.id, data) : createOS(data);
      const timeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout de conexão")), 7000)
      );

      await Promise.race([dbPromise, timeout]);

      setIsModalOpen(false);
      setEditingOS(null);
      fetchOS();
    } catch (error) {
      console.error(error);
      alert("A conexão com seu Firebase expirou ou foi barrada (Travou).\n\n" +
            "Motivos prováveis:\n" +
            "1. Firebase Rules: O seu banco de dados recém-criado foi gerado em 'Modo de Produção' e está bloqueando a criação. Altere as regras para 'allow read, write: if true;'\n" +
            "2. O Firestore Database ainda não foi criado lá no painel dentro deste projeto.\n" +
            "3. Os dados do seu .env estão incorretos.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteOS = async (id) => {
    if (window.confirm("Certeza que deseja excluir esta OS?")) {
      await deleteOS(id);
      fetchOS();
    }
  };

  const handleEditOS = (os) => {
    setEditingOS(os);
    setIsModalOpen(true);
  };

  const handleStatusChange = async (id, newStatus) => {
    await updateOS(id, { status: newStatus });
    fetchOS();
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <FiBox size={28} color="#3b82f6" />
          <span>CRM Pro</span>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
          <div style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', cursor: 'pointer' }}>
            <FiActivity size={20} />
            <span style={{ fontWeight: 500 }}>Dashboard OS</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div>
            <h1>Dashboard de Serviços</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Gerencie suas ordens de serviço pendentes e em andamento.
            </p>
          </div>
          <button className="btn" onClick={() => { setEditingOS(null); setIsModalOpen(true); }}>
            <FiPlus size={20} />
            Nova OS
          </button>
        </header>

        {loading ? (
          <div className="loading-state">Carregando ordens de serviço...</div>
        ) : (
          <OSList 
            ordens={ordens} 
            onEdit={handleEditOS}
            onDelete={handleDeleteOS}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>

      {isModalOpen && (
        <OSForm 
          onClose={() => { setIsModalOpen(false); setEditingOS(null); }} 
          onSave={handleSaveOS}
          initialData={editingOS}
          isSaving={isSaving}
        />
      )}
    </div>
  );
}

export default App;
