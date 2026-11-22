/**
 * AlumnusHub - Searchable Alumni Directory
 */

let dirBatchFilter = 'All';
let dirDeptFilter = 'All';
let dirSearchQuery = '';

function renderAlumniDirectory() {
  const container = document.getElementById('directory-grid');
  if (!container) return;

  const users = DB.getUsers();
  let alumniList = users.filter(u => u.role === 'alumni');

  if (dirBatchFilter !== 'All') {
    alumniList = alumniList.filter(a => a.batch === dirBatchFilter);
  }

  if (dirDeptFilter !== 'All') {
    alumniList = alumniList.filter(a => a.department.toLowerCase() === dirDeptFilter.toLowerCase());
  }

  if (dirSearchQuery.trim()) {
    const q = dirSearchQuery.toLowerCase();
    alumniList = alumniList.filter(a => 
      a.name.toLowerCase().includes(q) ||
      (a.company && a.company.toLowerCase().includes(q)) ||
      (a.designation && a.designation.toLowerCase().includes(q)) ||
      (a.skills && a.skills.some(s => s.toLowerCase().includes(q)))
    );
  }

  if (alumniList.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: #fff; border-radius: 12px; border: 1px solid var(--border-color);">
        <p style="font-size: 1.1rem; color: var(--text-muted);">No alumni profiles matched your search parameters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = alumniList.map(alum => `
    <div style="background: #ffffff; border-radius: 12px; border: 1px solid var(--border-color); padding: 22px; display: flex; flex-direction: column; box-shadow: var(--shadow-sm); transition: transform 0.2s ease;">
      <div style="display: flex; gap: 14px; align-items: center; margin-bottom: 14px;">
        <img src="${alum.avatar}" alt="${alum.name}" style="width: 58px; height: 58px; border-radius: 50%; object-fit: cover; border: 2px solid #ede3d8;">
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--primary-dark);">${alum.name}</h3>
          <div style="font-size: 0.84rem; color: var(--accent-terracotta); font-weight: 700;">${alum.designation}</div>
          <div style="font-size: 0.78rem; color: var(--text-muted);">${alum.company} • Batch ${alum.batch} (${alum.department})</div>
        </div>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-body); margin-bottom: 14px; line-height: 1.5;">
        ${alum.bio || 'Proud alumnus supporting fellow students and institutional growth.'}
      </p>

      <div style="margin-top: auto; display: flex; gap: 8px;">
        <a href="${alum.linkedin || '#'}" target="_blank" class="btn btn-outline-primary btn-sm" style="flex: 1;">
          LinkedIn
        </a>
        <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="initiateMentorshipBooking('${alum.id}')">
          Connect
        </button>
      </div>
    </div>
  `).join('');
}
