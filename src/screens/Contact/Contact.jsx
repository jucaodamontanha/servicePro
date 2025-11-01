import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PROFESSIONAL_DATA } from '../../constants/professionalData';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';

// Ícones simulados (usaria import de uma biblioteca real como Feather Icons ou Lucide)
const WhatsappIcon = () => <span style={{ color: '#25D366', fontSize: '24px', marginRight: '10px' }}>🟢</span>;
const EmailIcon = () => <span style={{ color: '#007bff', fontSize: '24px', marginRight: '10px' }}>📧</span>;
const WrenchIcon = () => <span style={{ color: '#333', fontSize: '24px', marginRight: '10px' }}>🔧</span>;

const Contact = () => {
    // 1. Captura o ID do profissional na URL
    const { id } = useParams();
    const professional = PROFESSIONAL_DATA; // Simula a busca pelo ID

    // Estado do Formulário
    const [formData, setFormData] = useState({
        serviceType: '',
        description: '',
        date: '',
        attachment: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        // Em um projeto real:
        // 1. Enviar formData para a API de Backend
        // 2. Mostrar mensagem de sucesso ao usuário
        console.log('Orçamento Solicitado para:', professional.name, formData);
        alert('Seu pedido de orçamento foi enviado com sucesso! O profissional entrará em contato.');
    };

    // 2. Implementação do Link do WhatsApp
    const generateWhatsappLink = () => {
        const textMessage = `Olá, ${professional.name}! Vi seu perfil na ServicePro e gostaria de solicitar um orçamento para o serviço de "${formData.serviceType || '[Tipo de Serviço]'}" no dia ${formData.date || '[Data Desejada]'}. Mais detalhes: ${formData.description || '[Adicionar detalhes aqui]'}.`;
        
        // Formato para URL: wa.me/seunumerosemdigitos?text=sua%20mensagem%20codificada
        const encodedText = encodeURIComponent(textMessage);
        
        // Remove caracteres não numéricos do telefone (se houver)
        const cleanNumber = professional.whatsappNumber.replace(/\D/g, ''); 

        return `https://wa.me/${cleanNumber}?text=${encodedText}`;
    };

    return (
        <div style={{ maxWidth: '960px', margin: '40px auto', padding: '20px' }}>
            <h2>Contatar Profissional: {professional.name}</h2>

            <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
                
                {/* COLUNA ESQUERDA: Formulário Pedido de Orçamento */}
                <div style={{ flex: 2, padding: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white' }}>
                    <h3>Formulário Pedido de Orçamento</h3>
                    <form onSubmit={handleFormSubmit}>
                        <label>Tipo de Serviço Desejado</label>
                        <Input
                            name="serviceType"
                            placeholder="Tipo para Orçamento"
                            value={formData.serviceType}
                            onChange={handleChange}
                            required
                        />
                        
                        <label style={{ marginTop: '15px', display: 'block' }}>Descrição de Trabalho</label>
                        <textarea
                            name="description"
                            placeholder="Detalhe o Trabalho (Descreva o que você precisa)"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', resize: 'vertical' }}
                            required
                        />

                        <label style={{ marginTop: '15px', display: 'block' }}>Data/Prazo Desejado</label>
                        <Input
                            name="date"
                            type="date"
                            value={formData.date}
                            onChange={handleChange}
                        />

                        <label style={{ marginTop: '15px', display: 'block' }}>Anexar Fotos</label>
                        <Input
                            name="attachment"
                            type="file"
                            onChange={handleChange}
                            style={{ border: 'none', padding: 0 }}
                        />

                        <Button type="submit" primary style={{ width: '100%', marginTop: '30px' }}>
                            Enviar Pedido de Contato/Orçamento
                        </Button>
                    </form>
                </div>

                {/* COLUNA DIREITA: Canais de Contato */}
                <div style={{ flex: 1, padding: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white' }}>
                    <h3>Canais de Contato</h3>
                    
                    {/* Botão WhatsApp */}
                    <a href={generateWhatsappLink()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <div style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '15px', margin: '10px 0', backgroundColor: '#e6ffe6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <WhatsappIcon />
                                <strong>WhatsApp</strong>
                            </div>
                            <Button style={{ backgroundColor: '#25D366' }}>Iniciar Conversa</Button>
                        </div>
                    </a>
                    
                    {/* Botão Email */}
                    <a href={`mailto:${professional.email}`} style={{ textDecoration: 'none' }}>
                        <div style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '15px', margin: '10px 0', backgroundColor: '#f0f8ff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <EmailIcon />
                                <strong>Email</strong>
                            </div>
                            <Button style={{ backgroundColor: '#007bff' }}>Enviar Conversa</Button>
                        </div>
                    </a>
                    
                    {/* Solicitar Orçamento (Redireciona para o topo ou ativa o formulário) */}
                    <div onClick={() => window.scrollTo(0, 0)} style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '15px', margin: '10px 0', backgroundColor: '#f9f9f9', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <WrenchIcon />
                            <strong>Solicitar Orçamento</strong>
                        </div>
                        <Button style={{ backgroundColor: '#333' }}>Preencher Formulário</Button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;