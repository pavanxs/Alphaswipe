'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Coin {
  coin: string;
  name: string;
  networks: string[];
  hasMemo: boolean;
  fixedOnly: boolean;
  variableOnly: boolean;
  tokenDetails?: {
    contractAddress: string;
    decimals: number;
  };
}

interface SwapResponse {
  id: string;
  createdAt: string;
  depositCoin: string;
  settleCoin: string;
  depositNetwork: string;
  settleNetwork: string;
  depositAddress: string;
  depositMemo?: string;
  settleAddress: string;
  settleMemo?: string;
  depositMin: string;
  depositMax: string;
  refundAddress?: string;
  refundMemo?: string;
  type: string;
  expiresAt: string;
  status: string;
  averageShiftSeconds: string;
  externalId?: string;
  settleCoinNetworkFee: string;
  networkFeeUsd: string;
}

interface SwapRequestBody {
  settleAddress: string;
  depositCoin: string;
  settleCoin: string;
  affiliateId: string;
  settleMemo?: string;
  refundAddress?: string;
  refundMemo?: string;
  depositNetwork?: string;
  settleNetwork?: string;
  externalId?: string;
}

export default function VariableSwapPage() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [fromCoin, setFromCoin] = useState<string>('');
  const [toCoin, setToCoin] = useState<string>('');
  const [settleAddress, setSettleAddress] = useState<string>('');
  const [settleMemo, setSettleMemo] = useState<string>('');
  const [refundAddress, setRefundAddress] = useState<string>('');
  const [refundMemo, setRefundMemo] = useState<string>('');
  const [affiliateId, setAffiliateId] = useState<string>('WnsGRWBkq');
  const [depositNetwork, setDepositNetwork] = useState<string>('');
  const [settleNetwork, setSettleNetwork] = useState<string>('');
  const [externalId, setExternalId] = useState<string>('');
  const [swapResult, setSwapResult] = useState<SwapResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch('https://sideshift.ai/api/v2/coins');
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        const data: Coin[] = await response.json();
        setCoins(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch coins');
      }
    };

    fetchCoins();
  }, []);

  const getUserIP = async (): Promise<string> => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error('Failed to fetch user IP:', error);
      return '127.0.0.1'; // Fallback IP
    }
  };

  const handleSwap = async () => {
    if (!fromCoin || !toCoin || !settleAddress || !affiliateId) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError(null);
    setSwapResult(null);

    const userIP = await getUserIP();

    const requestBody: SwapRequestBody = {
      settleAddress,
      depositCoin: fromCoin,
      settleCoin: toCoin,
      affiliateId,
    };

    if (settleMemo) requestBody.settleMemo = settleMemo;
    if (refundAddress) requestBody.refundAddress = refundAddress;
    if (refundMemo) requestBody.refundMemo = refundMemo;
    if (depositNetwork) requestBody.depositNetwork = depositNetwork;
    if (settleNetwork) requestBody.settleNetwork = settleNetwork;
    if (externalId) requestBody.externalId = externalId;

    try {
      const response = await fetch('https://sideshift.ai/api/v2/shifts/variable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sideshift-secret': process.env.NEXT_PUBLIC_SIDESHIFT_SECRET || '',
          'x-user-ip': userIP,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const result: SwapResponse = await response.json();
      console.log('Full API Response:', result);
      console.log('Deposit Address:', result.depositAddress);
      setSwapResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create swap');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Create Variable Swap</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Swap Details</CardTitle>
          <CardDescription>Enter all details for your variable swap</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fromCoin">Deposit Coin</Label>
              <Select value={fromCoin} onValueChange={setFromCoin}>
                <SelectTrigger>
                  <SelectValue placeholder="Select coin" />
                </SelectTrigger>
                <SelectContent>
                  {coins.filter(coin => !coin.fixedOnly).map((coin) => (
                    <SelectItem key={coin.coin} value={coin.coin}>
                      {coin.coin} - {coin.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="toCoin">Settle Coin</Label>
              <Select value={toCoin} onValueChange={setToCoin}>
                <SelectTrigger>
                  <SelectValue placeholder="Select coin" />
                </SelectTrigger>
                <SelectContent>
                  {coins.filter(coin => !coin.fixedOnly).map((coin) => (
                    <SelectItem key={coin.coin} value={coin.coin}>
                      {coin.coin} - {coin.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="depositNetwork">Deposit Network (if required)</Label>
              <Select value={depositNetwork} onValueChange={setDepositNetwork}>
                <SelectTrigger>
                  <SelectValue placeholder="Select network" />
                </SelectTrigger>
                <SelectContent>
                  {coins.find(coin => coin.coin === fromCoin)?.networks.map((network) => (
                    <SelectItem key={network} value={network}>
                      {network}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="settleNetwork">Settle Network (if required)</Label>
              <Select value={settleNetwork} onValueChange={setSettleNetwork}>
                <SelectTrigger>
                  <SelectValue placeholder="Select network" />
                </SelectTrigger>
                <SelectContent>
                  {coins.find(coin => coin.coin === toCoin)?.networks.map((network) => (
                    <SelectItem key={network} value={network}>
                      {network}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="settleAddress">Settle Address *</Label>
            <Input
              id="settleAddress"
              placeholder="Enter settle address"
              value={settleAddress}
              onChange={(e) => setSettleAddress(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="settleMemo">Settle Memo (optional)</Label>
            <Input
              id="settleMemo"
              placeholder="Enter settle memo"
              value={settleMemo}
              onChange={(e) => setSettleMemo(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="refundAddress">Refund Address (optional)</Label>
              <Input
                id="refundAddress"
                placeholder="Enter refund address"
                value={refundAddress}
                onChange={(e) => setRefundAddress(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="refundMemo">Refund Memo (optional)</Label>
              <Input
                id="refundMemo"
                placeholder="Enter refund memo"
                value={refundMemo}
                onChange={(e) => setRefundMemo(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="affiliateId">Affiliate ID *</Label>
            <Input
              id="affiliateId"
              placeholder="Enter affiliate ID"
              value={affiliateId}
              onChange={(e) => setAffiliateId(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="externalId">External ID (optional)</Label>
            <Input
              id="externalId"
              placeholder="Enter external ID"
              value={externalId}
              onChange={(e) => setExternalId(e.target.value)}
            />
          </div>

          <Button onClick={handleSwap} disabled={loading} className="w-full">
            {loading ? 'Creating Swap...' : 'Create Variable Swap'}
          </Button>

          {error && <p className="text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {swapResult && (
        <Card>
          <CardHeader>
            <CardTitle>Swap Created Successfully</CardTitle>
            <CardDescription>Details of your variable swap</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <strong>Swap ID:</strong> {swapResult.id}
              </div>
              <div>
                <strong>Created At:</strong> {new Date(swapResult.createdAt).toLocaleString()}
              </div>
              <div>
                <strong>Deposit Coin:</strong> {swapResult.depositCoin}
              </div>
              <div>
                <strong>Settle Coin:</strong> {swapResult.settleCoin}
              </div>
              <div>
                <strong>Deposit Network:</strong> {swapResult.depositNetwork}
              </div>
              <div>
                <strong>Settle Network:</strong> {swapResult.settleNetwork}
              </div>
              <div>
                <strong>Deposit Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{swapResult.depositAddress}</code>
              </div>
              <div>
                <strong>Settle Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{swapResult.settleAddress}</code>
              </div>
              {swapResult.depositMemo && (
                <div>
                  <strong>Deposit Memo:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{swapResult.depositMemo}</code>
                </div>
              )}
              {swapResult.settleMemo && (
                <div>
                  <strong>Settle Memo:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{swapResult.settleMemo}</code>
                </div>
              )}
              <div>
                <strong>Deposit Min:</strong> {swapResult.depositMin}
              </div>
              <div>
                <strong>Deposit Max:</strong> {swapResult.depositMax}
              </div>
              <div>
                <strong>Type:</strong> {swapResult.type}
              </div>
              <div>
                <strong>Status:</strong> {swapResult.status}
              </div>
              <div>
                <strong>Expires At:</strong> {new Date(swapResult.expiresAt).toLocaleString()}
              </div>
              <div>
                <strong>Average Shift Seconds:</strong> {swapResult.averageShiftSeconds}
              </div>
              <div>
                <strong>Settle Coin Network Fee:</strong> {swapResult.settleCoinNetworkFee}
              </div>
              <div>
                <strong>Network Fee USD:</strong> {swapResult.networkFeeUsd}
              </div>
              {swapResult.refundAddress && (
                <div>
                  <strong>Refund Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{swapResult.refundAddress}</code>
                </div>
              )}
              {swapResult.externalId && (
                <div>
                  <strong>External ID:</strong> {swapResult.externalId}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
