package Task01.jogorpg;

public class Mago extends Personagem{
    private int mana;
    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }
    public void setMana(int mana) {
        this.mana = mana;
    }

    public int ataqueEspecial() {
        if (mana >= 10){
            mana -= 10;
            return 25;
        }

        return super.atacar();
    }
}
