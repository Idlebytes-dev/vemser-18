package Task01.jogorpg;

public class Arqueiro extends Personagem{
    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public int atacar() {
        int dano = super.atacar();

        if (Math.random() < 0.20){
            System.out.println("Acerto critico!");
            return dano * 2;
        }

        return dano;
    }
}
