package Task01.jogorpg;

public class Mago extends Personagem{
    private int mana;
    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        setMana(mana);
    }

    public int getMana() {
        return mana;
    }
    public void setMana(int mana) {
        this.mana = Math.max(0, mana);
    }

    public int ataqueEspecial() {
        if (mana >= 10){
            mana -= 10;
            System.out.println("Mago usou o ataque especial!");
            return 25;
        }

        System.out.println("Mana insuficiente! Mago usou o ataque basico.");
        return super.atacar();
    }
}
