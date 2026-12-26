/*
    Licensed to the Apache Software Foundation (ASF) under one
    or more contributor license agreements.  See the NOTICE file
    distributed with this work for additional information
    regarding copyright ownership.  The ASF licenses this file
    to you under the Apache License, Version 2.0 (the
    "License"); you may not use this file except in compliance
    with the License.  You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing,
    software distributed under the License is distributed on an
    "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, either express or implied.  See the License for the
    specific language governing permissions and limitations
    under the License.
*/

const Util = require('../../internal/Util');

describe('Util', () => {
    describe('formatDeploymentTarget', () => {
        it('should return 1.0 when minor placement is missing', () => {
            expect(Util.formatDeploymentTarget('1')).toEqual('1.0');
        });

        it('should return 1.0 when 1.0 was passed', () => {
            expect(Util.formatDeploymentTarget('1.0')).toEqual('1.0');
        });

        it('should drop patch placement and return 1.0 when 1.0.0 was passed', () => {
            expect(Util.formatDeploymentTarget('1.0.0')).toEqual('1.0');
        });

        it('should kee patch placement and return 1.0.1 when 1.0.1 was passed', () => {
            expect(Util.formatDeploymentTarget('1.0.1')).toEqual('1.0.1');
        });

        it('should return 1.0 when partially contain valid semver', () => {
            expect(Util.formatDeploymentTarget('1.foobar')).toEqual('1.0');
        });

        it('should return null when invalud data is passed passed', () => {
            for (const test of [false, true, null, undefined, 'foobar']) {
                expect(Util.formatDeploymentTarget(test)).toEqual(undefined);
            }
        });
    });
});
