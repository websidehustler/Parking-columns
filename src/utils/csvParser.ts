import { Product } from '../types/Product';

export function parseCSV(csvText: string): Product[] {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  
  const products: Product[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const values = parseCSVLine(line);
    if (values.length < headers.length) continue;
    
    // Skip rows without essential data
    if (!values[2] || !values[3] || !values[4]) continue;
    
    const product: Product = {
      id: values[2] || `product-${Date.now()}-${i}`, // Use ID column or generate
      type: values[0] || '',
      brand: values[1] || '',
      sku: values[3] || '',
      title: values[4] || '',
      category: values[5] || '',
      part: values[6] || '',
      included: values[7] || '',
      color: values[8] || '',
      width: values[9] || '',
      depth: values[10] || '',
      height: values[11] || '',
      weight: values[12] || '',
      price: values[13] || '',
      technicalInfo: values[14] || '',
      description: values[15] || '',
      ipRating: values[16] || '',
      image: `https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400`
    };
    
    products.push(product);
  }
  
  return products;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
}

export function generateSampleCSV(): string {
  const headers = [
    'TYPE', 'BRAND', 'ID', 'SKU', 'TITLE', 'CATEGORY', 'PART', 
    'WHAT IS INCLUDED?', 'RAL 7016/ Unpainted', 'WIDTH', 'DEPTH', 
    'HEIGHT', 'Weight', 'PRICE', 'TECHNICAL INFORMATION', 
    'DESCRIPTION', 'IP RATING'
  ];
  
  const sampleData = [
    [
      'TYPE 1', 'PARKINGCOLUMNS', 'T1C', 'APO110B_1.2', 
      'ALUMINUM TYPE 1 COLUMN FOR CARS', 'CARS', 'COLUMN (1 only)', 
      'COWL INCLUDED', 'RAL 7016', '100mm', '80mm', '1180mm', 
      '5.5kg', '€ 505.00', 'Powder-coated aluminum with thickness of 3mm', 
      'Aluminum Columns for cars with removable front panel', 'IP54'
    ]
  ];
  
  return [headers.join(','), ...sampleData.map(row => row.join(','))].join('\n');
}