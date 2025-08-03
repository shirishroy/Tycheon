// utils/search.js
const searchPerfumes = (perfumes, query) => {
    const q = query.toLowerCase();
  
    return perfumes.filter((perfume) => {
      return (
        (perfume.name || '').toLowerCase().includes(q) ||
        (perfume.keywords || '').toLowerCase().includes(q) ||
        (perfume.description || '').toLowerCase().includes(q) ||
        (perfume.olfactoryNotes || '').toLowerCase().includes(q) ||
        (perfume.ingredients || '').toLowerCase().includes(q)
      );
    });
  };
  
  module.exports = { searchPerfumes };
  