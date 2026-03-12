import React from 'react';
import { View, Text, Image, ScrollView, SafeAreaView, StyleSheet } from 'react-native';

const App = () => {
  // 1. VARIÁVEIS DE TEXTO
  const textoCabecalho = "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet";
  const textoTitulo1 = "Categories";
  const textoTitulo2 = "Technology";
  const textoItem = "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh.";

  // 2. VARIÁVEIS DE CORES (Fundo e Fonte)
  const corBgPrincipal = '#1E4D92'; // Azul escuro do fundo
  const corBgBranco = '#FFFFFF';
  const corFonteClara = '#EAEAEA';
  const corFonteAzul = '#3B68A3';
  
  // Cores das categorias e barras
  const corCatLaranja = '#FF8C00';
  const corCatRoxa = '#A472D6';
  const corCatVerde = '#00C49A';
  const corBarraCinza = '#5C7EAD';
  const corBarraAmarela = '#FFC107';

  // 3. VARIÁVEIS DE TAMANHO DE FONTE
  const tamFonteCabecalho = 13;
  const tamFonteTitulo = 18;
  const tamFonteItem = 11;

  // 4. IMAGENS (Usando URLs de placeholder para rodar direto)
  const img1 = { uri: 'https://picsum.photos/100/100?random=1' };
  const img2 = { uri: 'https://picsum.photos/100/100?random=2' };
  const img3 = { uri: 'https://picsum.photos/100/100?random=3' };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: corBgPrincipal }}>
      <ScrollView>
        {/* CABEÇALHO AZUL */}
        <View style={{ padding: 25, paddingTop: 40 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
            <View style={{ width: 40, height: 40, backgroundColor: '#EAEAEA', borderRadius: 20 }} />
            <View style={{ width: 30, height: 30, backgroundColor: '#EAEAEA', borderRadius: 15 }} />
          </View>
          <Text style={{ color: corFonteClara, fontSize: tamFonteCabecalho, lineHeight: 20 }}>
            {textoCabecalho}
          </Text>
        </View>

        {/* ÁREA BRANCA (CONTEÚDO) */}
        <View style={{ 
          backgroundColor: corBgBranco, 
          flex: 1, 
          borderTopLeftRadius: 30, 
          borderTopRightRadius: 30, 
          padding: 25,
          minHeight: 600
        }}>
          
          {/* CATEGORIES */}
          <Text style={{ color: corFonteAzul, fontSize: tamFonteTitulo, fontWeight: 'bold', marginBottom: 15 }}>
            {textoTitulo1}
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
            <View style={{ backgroundColor: corCatLaranja, width: 80, height: 80, borderRadius: 20 }} />
            <View style={{ backgroundColor: corCatRoxa, width: 80, height: 80, borderRadius: 20 }} />
            <View style={{ backgroundColor: corCatVerde, width: 80, height: 80, borderRadius: 20 }} />
          </View>

          {/* TECHNOLOGY */}
          <Text style={{ color: corFonteAzul, fontSize: tamFonteTitulo, fontWeight: 'bold', marginBottom: 15 }}>
            {textoTitulo2}
          </Text>

          {/* ITEM 1 */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Image source={img1} style={{ width: 100, height: 70, borderRadius: 10, marginRight: 15 }} />
              <Text style={{ flex: 1, color: '#666', fontSize: tamFonteItem }}>{textoItem}</Text>
            </View>
            {/* Barra de Progresso */}
            <View style={{ height: 8, backgroundColor: corBarraCinza, borderRadius: 4, flexDirection: 'row' }}>
              <View style={{ width: '70%', backgroundColor: corBarraAmarela, borderRadius: 4 }} />
            </View>
          </View>

          {/* ITEM 2 */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Image source={img2} style={{ width: 100, height: 70, borderRadius: 10, marginRight: 15 }} />
              <Text style={{ flex: 1, color: '#666', fontSize: tamFonteItem }}>{textoItem}</Text>
            </View>
            <View style={{ height: 8, backgroundColor: corBarraCinza, borderRadius: 4, flexDirection: 'row' }}>
              <View style={{ width: '40%', backgroundColor: corCatLaranja, borderRadius: 4 }} />
            </View>
          </View>

          {/* ITEM 3 */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Image source={img3} style={{ width: 100, height: 70, borderRadius: 10, marginRight: 15 }} />
              <Text style={{ flex: 1, color: '#666', fontSize: tamFonteItem }}>{textoItem}</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;