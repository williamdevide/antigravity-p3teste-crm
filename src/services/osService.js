import { ref, push, get, child, update, remove } from 'firebase/database';
import { db } from '../firebase/config';

const osRefPath = 'ordensServico';

export const createOS = async (data) => {
  try {
    const newOSRef = push(ref(db, osRefPath));
    await update(newOSRef, {
      ...data,
      createdAt: Date.now(),
    });
    return newOSRef.key;
  } catch (e) {
    console.error("Erro ao criar OS:", e);
    throw e;
  }
};

export const getOSList = async () => {
  try {
    const snapshot = await get(child(ref(db), osRefPath));
    if (snapshot.exists()) {
      const data = snapshot.val();
      const list = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      }));
      // Ordena pelas mais recentes
      return list.sort((a, b) => b.createdAt - a.createdAt);
    }
    return [];
  } catch (e) {
    console.error("Erro ao listar OS:", e);
    throw e;
  }
};

export const updateOS = async (id, updatedData) => {
  try {
    const itemRef = ref(db, `${osRefPath}/${id}`);
    await update(itemRef, updatedData);
  } catch (e) {
    console.error("Erro ao atualizar OS:", e);
    throw e;
  }
};

export const deleteOS = async (id) => {
  try {
    const itemRef = ref(db, `${osRefPath}/${id}`);
    await remove(itemRef);
  } catch (e) {
    console.error("Erro ao excluir OS:", e);
    throw e;
  }
};
