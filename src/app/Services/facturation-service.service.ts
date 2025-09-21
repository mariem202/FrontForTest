import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FacturationServiceService {

  generateNumeroFacture(): string {
    const now = new Date();
    const datePart = formatDate(now, 'yyyyMMdd', 'en');
    const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `FAC-${datePart}-${randomPart}`;
  }

  calculerTVA(montantHT: number, tauxTVA: number = 0.19): number {
    return montantHT * tauxTVA;
  }

  calculerMontantTTC(montantHT: number, tauxTVA: number = 0.19): number {
    return montantHT * (1 + tauxTVA);
  }}
