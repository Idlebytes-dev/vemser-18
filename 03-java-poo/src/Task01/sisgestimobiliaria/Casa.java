package Task01.sisgestimobiliaria;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }
    public void setTamanhoQuintal(double tamanhoQuintal) {
        this.tamanhoQuintal = tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }
    public void setPossuiPiscina(boolean possuiPiscina) {
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao(){
        if (possuiPiscina){
            return super.calcularValorTotalLocacao() + 500;
        }
        return super.calcularValorTotalLocacao();
    }
}
