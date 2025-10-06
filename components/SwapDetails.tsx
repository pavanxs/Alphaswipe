'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Copy, ExternalLink, ArrowLeft } from 'lucide-react';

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

interface SwapDetailsProps {
  swapResult: SwapResponse;
  onClose: () => void;
  onBack?: () => void;
}

export function SwapDetails({ swapResult, onClose, onBack }: SwapDetailsProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <h1 className="text-2xl font-bold">Swap Created</h1>
          </div>
        </div>

        {/* Success Card */}
        <Card className="mb-6 border-green-200 bg-green-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-green-800 flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Swap Created Successfully
            </CardTitle>
            <CardDescription className="text-green-700">
              Your swap has been created. Complete the deposit to receive your tokens.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Swap Details */}
        <Card>
          <CardHeader>
            <CardTitle>Swap Details</CardTitle>
            <CardDescription>Complete information about your swap</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Swap ID:</span>
                <span className="font-mono text-sm">{swapResult.id}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Created:</span>
                <span className="text-sm">{new Date(swapResult.createdAt).toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Status:</span>
                <Badge variant="outline">{swapResult.status}</Badge>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Transaction Details</h3>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">You&apos;ll Deposit:</span>
                      <Badge variant="secondary">
                        {swapResult.depositCoin.toUpperCase()} on {swapResult.depositNetwork}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-muted p-2 rounded text-xs break-all">
                        {swapResult.depositAddress}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(swapResult.depositAddress)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    {swapResult.depositMemo && (
                      <div className="mt-2">
                        <span className="text-xs text-muted-foreground">Memo:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <code className="flex-1 bg-muted p-2 rounded text-xs">
                            {swapResult.depositMemo}
                          </code>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(swapResult.depositMemo || '')}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Amount Range:</span>
                    <span className="font-mono text-sm">
                      {swapResult.depositMin} - {swapResult.depositMax}
                    </span>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">You&apos;ll Receive:</span>
                      <Badge variant="default">
                        {swapResult.settleCoin.toUpperCase()} on {swapResult.settleNetwork}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-muted p-2 rounded text-xs break-all">
                        {swapResult.settleAddress}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(swapResult.settleAddress)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Additional Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span>{swapResult.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Expires:</span>
                    <span>{new Date(swapResult.expiresAt).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Est. Processing Time:</span>
                    <span>{swapResult.averageShiftSeconds}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Network Fee:</span>
                    <span>{swapResult.networkFeeUsd} USD</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button className="flex-1">
            <ExternalLink className="h-4 w-4 mr-2" />
            View on Explorer
          </Button>
        </div>
      </div>
    </div>
  );
}
