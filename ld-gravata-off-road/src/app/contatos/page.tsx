export default function ContatoPage() {
    return (
        <section className="section">
            <h1>Contato</h1>
            <form className="form" onSubmit={(e) => e.preventDefault()}>
                <input type="text" name="nome" placeholder="Seu nome" required />
                <input type="email" name="email" placeholder="Seu e-mail" required />
                <textarea name="mensagem" placeholder="Sua mensagem" rows={5} required />
                <button className="button" type="submit">Enviar</button>
            </form>
        </section>
    );
}