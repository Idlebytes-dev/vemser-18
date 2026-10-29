package Task01.jogorpg;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        setVida(vida);
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = Math.max(0, vida);
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public int atacar() {
        return nivel * 10;
    }

    //Retorna true se a vida do personagem for maior que zero
    public boolean receberDano(int dano) {
        if (dano >= 0){
            setVida(vida - dano);
        }

        return vida > 0;
    }

}
