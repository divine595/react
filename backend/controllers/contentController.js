import pool from '../config/database.js';

export const createContent = async (req, res) => {
  const { title, description, content, status } = req.body;
  const authorId = req.user.id;
  
  try {
    const [result] = await pool.query(
      'INSERT INTO contents (title, description, content, author_id, status) VALUES (?, ?, ?, ?, ?)',
      [title, description, content, authorId, status || 'draft']
    );
    res.status(201).json({ message: 'Content created', contentId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error creating content', error: error.message });
  }
};

export const getAllContents = async (req, res) => {
  try {
    const [contents] = await pool.query(`
      SELECT c.*, u.username as author 
      FROM contents c 
      LEFT JOIN users u ON c.author_id = u.id 
      ORDER BY c.created_at DESC
    `);
    res.json(contents);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching contents', error: error.message });
  }
};

export const getContentById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const [contents] = await pool.query(
      'SELECT c.*, u.username as author FROM contents c LEFT JOIN users u ON c.author_id = u.id WHERE c.id = ?',
      [id]
    );
    
    if (contents.length === 0) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    res.json(contents[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching content', error: error.message });
  }
};

export const updateContent = async (req, res) => {
  const { id } = req.params;
  const { title, description, content, status } = req.body;
  
  try {
    await pool.query(
      'UPDATE contents SET title = ?, description = ?, content = ?, status = ? WHERE id = ?',
      [title, description, content, status, id]
    );
    res.json({ message: 'Content updated' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating content', error: error.message });
  }
};

export const deleteContent = async (req, res) => {
  const { id } = req.params;
  
  try {
    await pool.query('DELETE FROM contents WHERE id = ?', [id]);
    res.json({ message: 'Content deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting content', error: error.message });
  }
};
