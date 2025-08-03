'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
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
    <Card className="w-full max-w-md mx-auto shadow-2xl rounded-2xl">
      <CardContent className="p-8 space-y-6">
        <div className="text-center">
            <p className="text-sm text-muted-foreground">Converted Amount</p>
            <p className="text-5xl font-bold text-primary">
                {currencies[toCurrency as keyof typeof currencies].symbol} {convertedAmount}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
                1 {fromCurrency} = {(currencies[toCurrency as keyof typeof currencies].rate / currencies[fromCurrency as keyof typeof currencies].rate).toFixed(4)} {toCurrency}
            </p>
        </div>
        
        <div className="space-y-4">
            <div>
                <label htmlFor="amount" className="text-xs font-medium text-muted-foreground">Amount</label>
                <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="h-14 text-xl font-bold rounded-xl"
                />
            </div>

          <div className="flex w-full items-end gap-2">
            <div className="flex-1">
              <label htmlFor="from" className="text-xs font-medium text-muted-foreground">From</label>
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger id="from" className="h-14 rounded-xl">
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
            
            <div>
              <Button variant="ghost" size="icon" onClick={handleSwapCurrencies} aria-label="Swap currencies" className="h-14 w-14 rounded-xl hover:bg-secondary">
                <ArrowRightLeft className="h-6 w-6 text-muted-foreground" />
              </Button>
            </div>
            
            <div className="flex-1">
              <label htmlFor="to" className="text-xs font-medium text-muted-foreground">To</label>
              <Select value={toCurrency} onValueChange={setToCurrency}>
                <SelectTrigger id="to" className="h-14 rounded-xl">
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
        </div>
      </CardContent>
    </Card>
  );
}
