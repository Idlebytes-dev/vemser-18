package Task01.jogorpg;

public class Guerreiro extends Personagem{

    public Guerreiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public boolean receberDano(int dano) {
        return super.receberDano(Math.max(0, dano - 5));
    }
}
