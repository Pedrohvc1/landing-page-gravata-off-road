"use client";

export default function ContatoPage() {
    return (
        <section className="section">
            <h1>Contato</h1>
            
            <div className="contact-intro">
                <p>
                    Entre em contato conosco para agendar sua aventura ou esclarecer dúvidas. 
                    Estamos prontos para proporcionar experiências inesquecíveis!
                </p>
            </div>

            <div className="contact-grid">
                <div className="contact-info">
                    <h2>🏢 Nossa Base</h2>
                    <div className="info-item">
                        <h3>📍 Endereço</h3>
                        <p>Rua João Bernardo, 28<br/>Santo Antônio, Gravatá - PE</p>
                    </div>

                    <div className="info-item">
                        <h3>📞 Telefones</h3>
                        <p>
                            <a href="tel:+5581985114036">(81) 9.8511-4036</a><br/>
                            <a href="tel:+5581981306157">(81) 9.8130-6157</a>
                        </p>
                    </div>

                    <div className="info-item">
                        <h3>👤 Responsável</h3>
                        <p>
                            <strong>Brenda Arcanjo</strong><br/>
                            <a href="https://instagram.com/gravataoffroad" target="_blank">@GravataOffRoad</a>
                        </p>
                    </div>

                    <div className="info-item">
                        <h3>⏰ Horários de Saída</h3>
                        <p>
                            7h | 7h30 | 8h<br/>
                            13h | 13h30 | 15h
                        </p>
                        <small>* Chegada 30min antes para instruções</small>
                    </div>

                    <div className="info-item">
                        <h3>💳 Formas de Pagamento</h3>
                        <ul>
                            <li>💰 PIX</li>
                            <li>💳 Cartão de crédito</li>
                            <li>💵 Dinheiro</li>
                        </ul>
                    </div>
                </div>

                <div className="contact-form">
                    <h2>📝 Envie sua Mensagem</h2>
                    <form className="form" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" name="nome" placeholder="Seu nome completo" required />
                        <input type="tel" name="telefone" placeholder="Seu WhatsApp" required />
                        <input type="email" name="email" placeholder="Seu e-mail" required />
                        
                        <select name="rota" required>
                            <option value="">Escolha a rota de interesse</option>
                            <option value="vertentes">🌊 Rota Vertentes (2h)</option>
                            <option value="friozinho-lua">🌙 Friozinho na Lua (3h)</option>
                            <option value="piquenique-lua">🧺 Piquenique na Lua (3h)</option>
                            <option value="cachaca">🥃 Rota da Cachaça</option>
                            <option value="palmeiras">🌴 Rota das Palmeiras (4h)</option>
                            <option value="friozinho-serra">🏔️ Friozinho na Serra (5h)</option>
                            <option value="piquenique-serra">🍓 Piquenique na Serra (5h)</option>
                            <option value="aguas">💧 Rota das Águas (5h)</option>
                            <option value="rio">🏞️ Rota do Rio (10h)</option>
                            <option value="outros">🤔 Quero saber mais sobre as rotas</option>
                        </select>

                        <select name="pacote" required>
                            <option value="">Escolha o pacote</option>
                            <option value="basic">📦 Pacote Basic</option>
                            <option value="premium">⭐ Pacote Premium</option>
                            <option value="duvida">❓ Preciso de ajuda para escolher</option>
                        </select>

                        <input type="number" name="pessoas" placeholder="Quantas pessoas?" min="1" max="10" required />
                        <input type="date" name="data-preferida" placeholder="Data preferida" />
                        
                        <textarea name="mensagem" placeholder="Conte-nos mais sobre sua aventura ideal, experiência com quadriciclos, ou qualquer dúvida..." rows={5} required />
                        
                        <button className="button" type="submit">
                            🚀 Enviar Solicitação
                        </button>
                    </form>

                    <div className="quick-contact">
                        <h3>💬 Contato Rápido</h3>
                        <p>Prefere WhatsApp? Clique para falar direto conosco:</p>
                        <a href="https://wa.me/5581985114036?text=Olá! Gostaria de agendar uma aventura de quadriciclo." 
                           className="whatsapp-button" target="_blank">
                            📱 WhatsApp Direto
                        </a>
                    </div>
                </div>
            </div>

            <div className="booking-reminder">
                <h2>📋 Lembrete Importante</h2>
                <div className="reminder-grid">
                    <div>
                        <strong>📅 Agendamento</strong><br/>
                        Todas as experiências são mediante agendamento prévio
                    </div>
                    <div>
                        <strong>💰 Reserva</strong><br/>
                        30% do valor para confirmar sua aventura
                    </div>
                    <div>
                        <strong>🆔 Idade</strong><br/>
                        Maior de 18 anos para conduzir o quadriciclo
                    </div>
                    <div>
                        <strong>👥 Acompanhante</strong><br/>
                        Não paga adicional (máx. 200kg por quadriciclo)
                    </div>
                </div>
            </div>
        </section>
    );
}