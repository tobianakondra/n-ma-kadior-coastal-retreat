import { Plugin } from 'vite';
import JavaScriptObfuscator from 'javascript-obfuscator';

export default function obfuscatorPlugin(): Plugin {
  return {
    name: 'vite-plugin-obfuscator',
    enforce: 'post',
    apply: 'build',
    
    generateBundle(_, bundle) {
      for (const fileName in bundle) {
        const chunk = bundle[fileName];
        
        if (chunk.type === 'chunk' && fileName.endsWith('.js')) {
          const obfuscationResult = JavaScriptObfuscator.obfuscate(chunk.code, {
            // Niveau de protection élevé mais performant
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.5, // 50% pour équilibre perf/protection
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 0.3, // Code mort pour confusion
            debugProtection: false, // Désactivé pour ne pas bloquer les outils dev
            debugProtectionInterval: 0,
            disableConsoleOutput: true,
            identifierNamesGenerator: 'hexadecimal',
            log: false,
            numbersToExpressions: true,
            renameGlobals: false, // Évite de casser les imports
            selfDefending: false, // Désactivé pour compatibilité
            simplify: true,
            splitStrings: true,
            splitStringsChunkLength: 5,
            stringArray: true,
            stringArrayCallsTransform: true,
            stringArrayCallsTransformThreshold: 0.5,
            stringArrayEncoding: ['base64'],
            stringArrayIndexShift: true,
            stringArrayRotate: true,
            stringArrayShuffle: true,
            stringArrayWrappersCount: 2,
            stringArrayWrappersChainedCalls: true,
            stringArrayWrappersParametersMaxCount: 4,
            stringArrayWrappersType: 'function',
            stringArrayThreshold: 0.75,
            transformObjectKeys: true,
            unicodeEscapeSequence: false, // Désactivé pour taille
          });
          
          chunk.code = obfuscationResult.getObfuscatedCode();
        }
      }
    },
  };
}
