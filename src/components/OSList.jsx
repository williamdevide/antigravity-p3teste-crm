import React from 'react';
import { FiEdit2, FiTrash2, FiUser, FiArrowRight } from 'react-icons/fi';

const OSCard = ({ os, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="os-card" data-status={os.status}>
      <div className="os-header">
        <h4 className="os-title">{os.titulo}</h4>
        <div className="os-actions">
          <button className="action-btn" title="Editar" onClick={() => onEdit(os)}>
            <FiEdit2 size={16} />
          </button>
          <button className="action-btn" title="Excluir" style={{ color: 'var(--danger-color)' }} onClick={() => onDelete(os.id)}>
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
      
      <p className="os-desc">{os.descricao}</p>
      
      <div className="os-footer">
        <div className="os-client">
          <FiUser size={14} />
          <span>{os.cliente}</span>
        </div>
        
        {os.status === 'pendente' && (
          <button className="action-btn" onClick={() => onStatusChange(os.id, 'andamento')} title="Mover para Andamento">
            <FiArrowRight size={16} style={{ color: 'var(--accent-color)' }} />
          </button>
        )}
        {os.status === 'andamento' && (
          <button className="action-btn" onClick={() => onStatusChange(os.id, 'concluida')} title="Mover para Concluída">
            <FiArrowRight size={16} style={{ color: 'var(--success-color)' }} />
          </button>
        )}
      </div>
    </div>
  );
};

const OSList = ({ ordens, onEdit, onDelete, onStatusChange }) => {
  const getOrdensByStatus = (status) => ordens.filter(os => os.status === status);

  const pendentes = getOrdensByStatus('pendente');
  const andamento = getOrdensByStatus('andamento');
  const concluidas = getOrdensByStatus('concluida');

  return (
    <div className="kanban-board">
      <div className="kanban-column">
        <h3>
          Pendente
          <span className="count-badge">{pendentes.length}</span>
        </h3>
        {pendentes.map(os => (
          <OSCard key={os.id} os={os} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
        ))}
        {pendentes.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 13, textAlign: 'center', marginTop: '20px' }}>Nenhuma OS pendente</p>}
      </div>

      <div className="kanban-column">
        <h3>
          Em Andamento
          <span className="count-badge">{andamento.length}</span>
        </h3>
        {andamento.map(os => (
          <OSCard key={os.id} os={os} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
        ))}
        {andamento.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 13, textAlign: 'center', marginTop: '20px' }}>Nenhuma OS em andamento</p>}
      </div>

      <div className="kanban-column">
        <h3>
          Concluída
          <span className="count-badge">{concluidas.length}</span>
        </h3>
        {concluidas.map(os => (
          <OSCard key={os.id} os={os} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
        ))}
        {concluidas.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 13, textAlign: 'center', marginTop: '20px' }}>Nenhuma OS concluída</p>}
      </div>
    </div>
  );
};

export default OSList;
