package Task01.contasbancarias;

public class ContaCorrente extends ContaBancaria{
    private double limiteChequeEspecial;

    public ContaCorrente(String titular, String numeroConta, double limiteChequeEspecial) {
        super(titular, numeroConta);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }
    public void setLimiteChequeEspecial(double limiteChequeEspecial) {
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && getSaldo() - valor >= limiteChequeEspecial){
            super.sacar(valor);
        }
        else {
            System.out.println("Saldo insuficiente!");
        }
    }
}
