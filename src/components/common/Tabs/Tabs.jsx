import React, { useState } from 'react';

const TabButton = ({ isActive, onClick, children }) => (
    <button
        onClick={onClick}
        style={{
            padding: '10px 20px',
            marginRight: '10px',
            border: 'none',
            borderBottom: isActive ? '3px solid #007bff' : '3px solid transparent',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontWeight: isActive ? 'bold' : 'normal',
            color: isActive ? '#007bff' : '#333'
        }}
    >
        {children}
    </button>
);

const Tabs = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(tabs[0].key);

    const ActiveContent = tabs.find(tab => tab.key === activeTab)?.content;

    return (
        <div style={{ width: '100%' }}>
            <div style={{ borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
                {tabs.map(tab => (
                    <TabButton
                        key={tab.key}
                        isActive={tab.key === activeTab}
                        onClick={() => setActiveTab(tab.key)}
                    >
                        {tab.title}
                    </TabButton>
                ))}
            </div>
            <div style={{ padding: '10px' }}>
                {ActiveContent}
            </div>
        </div>
    );
};

export default Tabs;