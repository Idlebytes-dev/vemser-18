package Task01.sisvendaingressos;

public class IngressoVIP extends Ingresso{
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }
    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal(){
        if (temOpenBar){
            return super.calcularPrecoFinal() + (valorCamarote + (valorCamarote * 0.5));
        }
        return super.calcularPrecoFinal() + valorCamarote;
    }
}
