# Exemplo: PR que aponta um registro DNS para o servidor novo

> **Caso fictício.** Projeto, domínio, endereços e números inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606) e o endereço IP é da faixa de documentação (RFC 5737).

## Pedido
"A API vai mudar de servidor. Aponta o api.loja-modelo.example para o servidor novo." O DNS já é gerenciado com OpenTofu neste projeto.

## Mudança (branch `infra/dns-api-servidor-novo`)
```hcl
resource "provedor_dns_record" "api" {
  zone  = var.zona
  name  = "api"
  type  = "A"
-  value = "192.0.2.10"
+  value = "192.0.2.20"
  ttl   = 300
}
```

## Corpo do PR
```markdown
## O que muda
O endereço api.loja-modelo.example passa a apontar para o servidor novo.

## Por quê
Tarefa de migração da API (servidor antigo sai do ar no fim do mês).

## Plano
  # provedor_dns_record.api will be updated in-place
  ~ value = "192.0.2.10" -> "192.0.2.20"
Plan: 0 to add, 1 to change, 0 to destroy.

## Como testei
Servidor novo responde: curl -sI --resolve api.loja-modelo.example:443:192.0.2.20 https://api.loja-modelo.example/health -> HTTP/2 200

## Como desfazer
Reverter este PR e aplicar; o plano de volta mostra value "192.0.2.20" -> "192.0.2.10".
Com TTL de 300 segundos, parte dos visitantes pode ver o endereço antigo por alguns minutos.

## Custo
Nenhum custo novo.

## Aprovação
Produção só depois do ok da sócia responsável neste PR.
```

## Depois do ok e do merge
```
$ tofu apply
Apply complete! Resources: 0 added, 1 changed, 0 destroyed.
$ tofu plan
No changes. Your infrastructure matches the configuration.
$ dig +short api.loja-modelo.example
192.0.2.20
```
Inventário atualizado: API agora no servidor novo; alerta do `observabilidade` apontado para o endereço novo.
