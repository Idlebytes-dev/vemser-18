package Task01.sisvendaingressos;

public class IngressoMeia extends Ingresso{
    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }
    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal(){
        return super.calcularPrecoFinal() - (super.calcularPrecoFinal() * percentualDesconto);
    }
}
