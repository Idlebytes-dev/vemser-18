package Task01.contasbancarias;

public class ContaBancaria {
    private String titular;
    private String numeroConta;
    private double saldo = 0;

    public ContaBancaria(String titular, String numeroConta) {
        this.titular = titular;
        this.numeroConta = numeroConta;
    }

    public String getTitular() {
        return titular;
    }
    public String getNumeroConta() {
        return numeroConta;
    }
    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        if (valor <= 0){
            System.out.println("Valor invalido!");
            return;
        }
        saldo += valor;
    }
    public void sacar(double valor) {
        saldo -= valor;
    }


}
