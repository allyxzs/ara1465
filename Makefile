.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1465 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1465 demo

grafico:
	./bin/ara1465 grafico > assets/grafico.svg

serve:
	./bin/ara1465 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1465 grafico | diff assets/grafico.svg -
	./bin/ara1465 demo > /dev/null
	./bin/ara1465 assess exemplo/cenario.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
