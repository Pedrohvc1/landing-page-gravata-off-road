export default function PrecosPage() {
    return (
        <section className="section">
            <h1>Pacotes e Preços</h1>
            <p>Escolha o pacote ideal para sua aventura. Todos os preços incluem equipamentos de segurança e monitoramento profissional.</p>
            
            <div className="packages-comparison">
                <div className="package-card basic">
                    <h2>📦 Pacote Basic</h2>
                    <p className="package-description">Essencial para uma aventura segura</p>
                    
                    <h3>Inclusos:</h3>
                    <ul>
                        <li>✓ Lounge de espera</li>
                        <li>✓ Wi-Fi gratuito</li>
                        <li>✓ Smart TV</li>
                        <li>✓ Monitores especializados</li>
                        <li>✓ Mecânicos de apoio</li>
                        <li>✓ Socorrista</li>
                        <li>✓ Kit primeiros socorros</li>
                        <li>✓ Cinto e capacete infantil</li>
                        <li>✓ Rádios comunicadores</li>
                        <li>✓ Itens de reparo emergencial</li>
                        <li>✓ Cooler coletivo com água</li>
                    </ul>
                </div>

                <div className="package-card premium">
                    <h2>⭐ Pacote Premium</h2>
                    <p className="package-description">Experiência completa e exclusiva</p>
                    
                    <h3>Tudo do Basic +:</h3>
                    <ul>
                        <li>✓ Camisa de proteção UV</li>
                        <li>✓ Balaclava</li>
                        <li>✓ Crachá personalizado</li>
                        <li>✓ Capa de chuva</li>
                        <li>✓ Pulseira de identificação</li>
                        <li>✓ Banheiro com chuveiro quente</li>
                        <li>✓ Estacionamento fechado</li>
                        <li>✓ Lounge com bolo, café, chá, água e biscoitos</li>
                        <li>✓ Apólice de seguros aventura</li>
                        <li>✓ Caixa de som JBL</li>
                        <li>✓ Fotografias na área interna</li>
                        <li>✓ Drone (verificar disponibilidade)</li>
                        <li>✓ Cooler individual com água</li>
                        <li>✓ Pet friendly</li>
                        <li>✓ Cesta de piquenique vazia</li>
                        <li>✓ Toalha</li>
                    </ul>
                </div>
            </div>

            <div className="routes-pricing">
                <h2>Preços por Rota</h2>
                
                <div className="pricing-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Rota</th>
                                <th>Duração</th>
                                <th>Premium</th>
                                <th>Basic</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>🌊 Rota Vertentes</td>
                                <td>2h</td>
                                <td>R$ 349,00</td>
                                <td>R$ 279,00</td>
                            </tr>
                            <tr>
                                <td>🌙 Friozinho na Lua</td>
                                <td>3h</td>
                                <td>R$ 439,00</td>
                                <td>R$ 329,00</td>
                            </tr>
                            <tr>
                                <td>🧺 Piquenique na Lua</td>
                                <td>3h</td>
                                <td>R$ 439,00</td>
                                <td>R$ 329,00</td>
                            </tr>
                            <tr>
                                <td>🥃 Rota da Cachaça</td>
                                <td>-</td>
                                <td>R$ 519,00</td>
                                <td>R$ 399,00</td>
                            </tr>
                            <tr>
                                <td>🌴 Rota das Palmeiras</td>
                                <td>4h</td>
                                <td>R$ 559,00</td>
                                <td>R$ 419,00</td>
                            </tr>
                            <tr>
                                <td>🏔️ Friozinho na Serra</td>
                                <td>5h</td>
                                <td>R$ 649,00</td>
                                <td>R$ 499,00</td>
                            </tr>
                            <tr>
                                <td>🍓 Piquenique na Serra</td>
                                <td>5h</td>
                                <td>R$ 649,00</td>
                                <td>R$ 499,00</td>
                            </tr>
                            <tr>
                                <td>💧 Rota das Águas</td>
                                <td>5h</td>
                                <td>R$ 649,00</td>
                                <td>R$ 499,00</td>
                            </tr>
                            <tr className="extreme-route">
                                <td>🏞️ Rota do Rio</td>
                                <td>10h</td>
                                <td>R$ 1.200,00</td>
                                <td>Não disponível</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="additional-pricing">
                <h2>Serviços Adicionais</h2>
                
                <div className="additional-services-grid">
                    <div className="service-price">
                        <h3>🚗 Acompanhamento (veículo próprio)</h3>
                        <div>
                            <span>Basic: <strong>R$ 100,00</strong></span><br/>
                            <span>Premium: <strong>R$ 200,00</strong></span>
                        </div>
                    </div>
                    
                    <div className="service-price">
                        <h3>🧺 Cesta de Piquenique</h3>
                        <div>
                            <span>Valores sob consulta</span><br/>
                            <span>📞 (81) 9.9288-3177</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="booking-terms">
                <h2>Condições de Pagamento e Cancelamento</h2>
                
                <div className="terms-grid">
                    <div className="term-section">
                        <h3>💳 Formas de Pagamento</h3>
                        <ul>
                            <li>💰 PIX</li>
                            <li>💳 Cartão de crédito (taxa da maquininha)</li>
                            <li>💵 Dinheiro</li>
                        </ul>
                    </div>

                    <div className="term-section">
                        <h3>📅 Reserva</h3>
                        <ul>
                            <li>🎯 30% do valor para confirmar agendamento</li>
                            <li>⏰ Chegada 30min antes do horário</li>
                            <li>🎂 Maior de 18 anos para conduzir</li>
                            <li>👥 Acompanhante não paga adicional</li>
                        </ul>
                    </div>

                    <div className="term-section">
                        <h3>❌ Política de Cancelamento</h3>
                        <ul>
                            <li>📆 1 reagendamento gratuito com 72h de antecedência</li>
                            <li>🎟️ Voucher com 30 dias de validade (sem reembolso)</li>
                            <li>⚠️ Menos de 72h: pagamento integral sem reagendamento</li>
                            <li>🌧️ Não cancelamos por condições climáticas</li>
                            <li>❌ "No show": sem reembolso</li>
                            <li>🔧 Cancelamento por problemas técnicos: reembolso integral</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}