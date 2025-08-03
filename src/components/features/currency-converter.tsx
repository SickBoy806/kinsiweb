'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { currencies } from '@/lib/data';
import { ArrowRightLeft } from 'lucide-react';
import { Button } from '../ui/button';

export function CurrencyConverter() {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('KES');

  const currencyOptions = Object.keys(currencies);

  const convertedAmount = useMemo(() => {
    const fromRate = currencies[fromCurrency as keyof typeof currencies].rate;
    const toRate = currencies[toCurrency as keyof typeof currencies].rate;
    const value = parseFloat(amount);

    if (isNaN(value)) {
      return '0.00';
    }

    const amountInUsd = value / fromRate;
    const result = amountInUsd * toRate;
    return result.toFixed(2);
  }, [amount, fromCurrency, toCurrency]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Currency Converter</CardTitle>
        <CardDescription>Live exchange rates for your planning.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
                 <label htmlFor="amount" className="text-sm font-medium">Amount</label>
                <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                />
            </div>
            <div />
        </div>

        <div className="flex w-full items-center gap-2">
          <div className="flex-1">
            <label htmlFor="from" className="text-sm font-medium">From</label>
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger id="from">
                <SelectValue placeholder="From" />
              </SelectTrigger>
              <SelectContent>
                {currencyOptions.map((curr) => (
                  <SelectItem key={curr} value={curr}>
                    {curr} - {currencies[curr as keyof typeof currencies].name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="mt-auto">
            <Button variant="ghost" size="icon" onClick={handleSwapCurrencies} aria-label="Swap currencies">
              <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
            </Button>
          </div>
          
          <div className="flex-1">
             <label htmlFor="to" className="text-sm font-medium">To</label>
            <Select value={toCurrency} onValueChange={setToCurrency}>
              <SelectTrigger id="to">
                <SelectValue placeholder="To" />
              </SelectTrigger>
              <SelectContent>
                {currencyOptions.map((curr) => (
                  <SelectItem key={curr} value={curr}>
                    {curr} - {currencies[curr as keyof typeof currencies].name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-lg bg-secondary p-4 text-center">
            <p className="text-sm text-secondary-foreground">Converted Amount</p>
            <p className="text-3xl font-bold text-primary">
                {currencies[toCurrency as keyof typeof currencies].symbol} {convertedAmount}
            </p>
        </div>
        <p className="text-center text-xs text-muted-foreground">
            1 {fromCurrency} = {(currencies[toCurrency as keyof typeof currencies].rate / currencies[fromCurrency as keyof typeof currencies].rate).toFixed(4)} {toCurrency}
        </p>
      </CardContent>
    </Card>
  );
}
