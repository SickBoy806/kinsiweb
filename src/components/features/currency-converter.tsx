'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { currencies } from '@/lib/data';
import { ArrowRightLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Send, BarChart, Bell } from 'lucide-react';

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
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Currency Converter</CardTitle>
        <CardDescription>Live exchange rates for your planning.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="convert" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-transparent p-0">
            <TabsTrigger value="convert" className="rounded-md">
              <ArrowRightLeft className="mr-2" /> Convert
            </TabsTrigger>
            <TabsTrigger value="send" className="rounded-md">
              <Send className="mr-2" /> Send
            </TabsTrigger>
            <TabsTrigger value="charts" className="rounded-md">
              <BarChart className="mr-2" /> Charts
            </TabsTrigger>
            <TabsTrigger value="alerts" className="rounded-md">
              <Bell className="mr-2" /> Alerts
            </TabsTrigger>
          </TabsList>
          <TabsContent value="convert" className="mt-4 rounded-lg bg-card p-6">
            <div className="space-y-4">
                <div>
                    <label htmlFor="amount" className="text-sm font-medium text-muted-foreground">Amount</label>
                    <Input
                        id="amount"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="h-12 text-2xl font-bold"
                    />
                </div>

              <div className="flex w-full items-center gap-2">
                <div className="flex-1">
                  <label htmlFor="from" className="text-sm font-medium text-muted-foreground">From</label>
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
                  <label htmlFor="to" className="text-sm font-medium text-muted-foreground">To</label>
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

                <div>
                    <p className="text-sm text-muted-foreground">Converted Amount</p>
                    <p className="text-3xl font-bold text-primary">
                        {currencies[toCurrency as keyof typeof currencies].symbol} {convertedAmount}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        1 {fromCurrency} = {(currencies[toCurrency as keyof typeof currencies].rate / currencies[fromCurrency as keyof typeof currencies].rate).toFixed(4)} {toCurrency}
                    </p>
                </div>

                <Button className="w-full text-lg font-semibold py-6">Convert</Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
