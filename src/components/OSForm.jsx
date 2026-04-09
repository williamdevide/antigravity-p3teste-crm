import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';

const OSForm = ({ onClose, onSave, initialData, isSaving }) => {
  const [formData, setFormData] = useState({
    titulo: initialData?.titulo || '',
    cliente: initialData?.cliente || '',
    descricao: initialData?.descricao || '',
    status: initialData?.status || 'pendente'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isSaving) {
      onSave(formData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content">
        <div className="modal-header">
          <h2>{initialData ? 'Editar OS' : 'Nova Ordem de Serviço'}</h2>
          <button className="close-btn" onClick={onClose} type="button" disabled={isSaving}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label>Título da OS</label>
            <input 
              required
              className="form-input"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Ex: Instalação de Ar Condicionado"
              disabled={isSaving}
            />
          </div>
          
          <div className="form-group">
            <label>Cliente</label>
            <input 
              required
              className="form-input"
              name="cliente"
              value={formData.cliente}
              onChange={handleChange}
              placeholder="Nome do cliente"
              disabled={isSaving}
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select 
              className="form-input"
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={isSaving}
            >
              <option value="pendente">Pendente</option>
              <option value="andamento">Em Andamento</option>
              <option value="concluida">Concluída</option>
            </select>
          </div>

          <div className="form-group">
            <label>Descrição</label>
            <textarea 
              required
              className="form-input"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              rows={4}
              placeholder="Detalhes adicionais do serviço..."
              disabled={isSaving}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSaving}>Cancelar</button>
            <button type="submit" className="btn" disabled={isSaving}>
              {isSaving ? "Aguardando Firebase..." : "Salvar OS"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OSForm;
