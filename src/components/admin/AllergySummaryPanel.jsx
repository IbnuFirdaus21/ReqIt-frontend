import React from 'react';
import CountUp from '../common/CountUp';
import { allergyLabel, allergyListLabel } from '../../constants/allergies';
import { matchesSearch } from '../../utils/search';

const cardStyle = (borderColor = '#e8f5e9') => ({
    background: 'white',
    borderRadius: '16px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    border: `1px solid ${borderColor}`
});

const tableHeaderStyle = {
    padding: '12px 16px',
    textAlign: 'left',
    color: '#666',
    fontWeight: '600',
    borderBottom: '1px solid #eee'
};

function AllergySummaryPanel({ isActive, allergySummary, searchQuery }) {
    const totalStudents = allergySummary?.totalAllergyStudents || 0;
    const students = (allergySummary?.allergyUsers || []).filter(student => matchesSearch(
        searchQuery,
        student.nis,
        student.full_name,
        student.class,
        student.email,
        student.allergy_note,
        allergyListLabel(student.allergies_details)
    ));

    return (
        <div className={`content-area ${isActive ? 'active' : ''} ${searchQuery ? 'is-searching' : ''}`}>
            <h2 style={{ marginBottom: '24px', color: '#2D6A4F' }}>
                Data Alergi Siswa
            </h2>

            {allergySummary && (
                <>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: '16px',
                        marginBottom: '32px'
                    }}>
                        <div className="stat-card" style={cardStyle('#e8f5e9')}>
                            <p style={{ fontSize: '36px', fontWeight: '700', color: '#2D6A4F', margin: '0 0 6px' }}>
                                <CountUp value={allergySummary.totalAllergyStudents} isActive={isActive} />
                            </p>
                            <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>
                                Total Siswa dengan Alergi
                            </p>
                        </div>

                        <div className="stat-card" style={cardStyle('#fdecea')}>
                            <p style={{ fontSize: '36px', fontWeight: '700', color: '#c0392b', margin: '0 0 6px' }}>
                                <CountUp value={allergySummary.totalMedis} isActive={isActive} />
                            </p>
                            <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>
                                Alergi Medis
                            </p>
                        </div>

                        <div className="stat-card" style={cardStyle('#fff3e0')}>
                            <p style={{ fontSize: '36px', fontWeight: '700', color: '#a15c00', margin: '0 0 6px' }}>
                                <CountUp value={allergySummary.totalPreferensi} isActive={isActive} />
                            </p>
                            <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>
                                Preferensi (Tidak Suka)
                            </p>
                        </div>

                        {allergySummary.allergyStats?.slice(0, 5).map((item, index) => (
                            <div key={index} className="stat-card" style={cardStyle('#e8f5e9')}>
                                <p style={{ fontSize: '36px', fontWeight: '700', color: '#3F6F4E', margin: '0 0 6px' }}>
                                    <CountUp value={item.total} isActive={isActive} />
                                </p>
                                <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>
                                    {allergyLabel(item.allergy)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="panel-block" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '24px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                        marginBottom: '32px'
                    }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '15px', color: '#333' }}>
                            Distribusi Alergi
                        </h3>
                        {allergySummary.allergyStats?.map((item, index) => {
                            const widthPercent = totalStudents > 0
                                ? Math.round((item.total / totalStudents) * 100)
                                : 0;

                            return (
                                <div key={index} style={{ marginBottom: '14px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span style={{ fontSize: '13px', color: '#444' }}>
                                            {allergyLabel(item.allergy)}
                                        </span>
                                        <span style={{ fontSize: '13px', fontWeight: '600', color: '#2D6A4F' }}>
                                            {item.total} siswa
                                        </span>
                                    </div>
                                    <div style={{
                                        background: '#f0f0f0',
                                        borderRadius: '50px',
                                        height: '8px',
                                        overflow: 'hidden'
                                    }}>
                                        <div className="allergy-bar" style={{
                                            height: '100%',
                                            borderRadius: '50px',
                                            background: '#3F6F4E',
                                            width: `${widthPercent}%`,
                                            transition: 'width 0.6s ease'
                                        }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="panel-block" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '24px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '15px', color: '#333' }}>
                            Daftar Siswa dengan Alergi
                        </h3>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                                <thead>
                                    <tr style={{ background: '#f8faf8' }}>
                                        <th style={tableHeaderStyle}>NIS</th>
                                        <th style={tableHeaderStyle}>Nama Lengkap</th>
                                        <th style={tableHeaderStyle}>Kelas</th>
                                        <th style={tableHeaderStyle}>Detail Alergi</th>
                                        <th style={tableHeaderStyle}>Jenis</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((student, index) => (
                                        <tr key={index} className="allergy-row" style={{ borderBottom: '1px solid #f5f5f5' }}>
                                            <td style={{ padding: '12px 16px', color: '#888' }}>
                                                {student.nis}
                                            </td>
                                            <td style={{ padding: '12px 16px', fontWeight: '500', color: '#333' }}>
                                                {student.full_name}
                                            </td>
                                            <td style={{ padding: '12px 16px' }}>
                                                <span style={{
                                                    background: '#e8f5e9',
                                                    color: '#2D6A4F',
                                                    padding: '3px 10px',
                                                    borderRadius: '20px',
                                                    fontSize: '12px',
                                                    fontWeight: '500'
                                                }}>
                                                    {student.class}
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px 16px', color: '#555' }}>
                                                {allergyListLabel(student.allergies_details)}
                                                {student.allergy_note && (
                                                    <small className="allergy-note">
                                                        Ditulis siswa: “{student.allergy_note}”
                                                    </small>
                                                )}
                                            </td>
                                            <td style={{ padding: '12px 16px' }}>
                                                <span style={{
                                                    background: student.allergy_type === 'preferensi' ? '#fff3e0' : '#fdecea',
                                                    color: student.allergy_type === 'preferensi' ? '#a15c00' : '#c0392b',
                                                    padding: '3px 10px',
                                                    borderRadius: '20px',
                                                    fontSize: '12px',
                                                    fontWeight: '500',
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                    {student.allergy_type === 'preferensi' ? 'Preferensi' : 'Alergi Medis'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {students.length === 0 && (
                                        <tr>
                                            <td colSpan={5} style={{ padding: '16px', color: '#888' }}>
                                                {searchQuery ? 'Tidak ada siswa yang cocok.' : 'Belum ada siswa dengan alergi.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default AllergySummaryPanel;
